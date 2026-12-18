import { getCurrentUser, jsonError } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { challenges } from "@/lib/assessments";
export const runtime="nodejs";
export async function POST(request:Request){
    
 const user=await getCurrentUser();
 if(!user)
    return jsonError("Sign in to submit an assessment.",401);
 let body:any;
 try{
    body=await request.json()
    }
catch{
    return jsonError("Invalid JSON request.")
    }
 const challenge=challenges.find(x=>x.id===body?.challengeId);
 const code=body?.code;
 if(!challenge)
    return jsonError("Unknown assessment.");
if(typeof code!=="string"||!code.trim()||code.length>12000)
    return jsonError("Submit Python code between 1 and 12,000 characters.");
 const runner=(process.env.RUNNER_API_URL||"http://localhost:8000").replace(/\/$/,"");
 const harness=`\n\n# --- Academy hidden assessment checks ---\nimport contextlib as _ctx, io as _io\n_academy_ns = {"__name__": "__main__"}\nwith _ctx.redirect_stdout(_io.StringIO()), _ctx.redirect_stderr(_io.StringIO()):\n    exec(compile(${JSON.stringify(code)}, "<learner-submission>", "exec"), _academy_ns, _academy_ns)\n${challenge.tests.map((t,i)=>`try:\n    exec(${JSON.stringify(t)}, _academy_ns, _academy_ns)\n    print("__ACADEMY_TEST_${i}:PASS__")\nexcept Exception as exc:\n    print("__ACADEMY_TEST_${i}:FAIL__", type(exc).__name__, str(exc))`).join("\n")}`;
 try{
    const response=await fetch(`${runner}/api/run`,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({code:code+harness}),
        signal:AbortSignal.timeout(12000)
    });
    console.log(0)
    
    if(!response.ok)
        return jsonError("The Python runner is unavailable.",503);
    const result=await response.json();
    console.log(1, result)
    if(result.status==="not_configured")
        return jsonError("Python execution is not configured. Enable the isolated Docker runner.",503);
    const output=String(result.output||"");
    const checks=challenge.tests.map((_,i)=>({name:`Test ${i+1}`,passed:output.includes(`__ACADEMY_TEST_${i}:PASS__`)}));
    const passed=checks.filter(x=>x.passed).length;
    const score=Math.round(passed/checks.length*100);
    const success=result.status==="success"&&passed===checks.length;
    let aiFeedback="";
    const apiKey=process.env.OPENAI_API_KEY;
    if(apiKey){
        console.log(0, "Submit apiKey:", apiKey)
        try{
            const base=(process.env.OPENAI_BASE_URL||"https://api.openai.com/v1").replace(/\/$/,"");
            const ai=await fetch(`${base}/chat/completions`,{
                method:"POST",
                headers:{"Content-Type":"application/json",
                    Authorization:`Bearer ${apiKey}`},
                signal:AbortSignal.timeout(12000),
                body:JSON.stringify({
                    model:process.env.OPENAI_MODEL||"gpt-4o-mini",
                    temperature:0.2,
                    max_tokens:250,
                    messages:[{
                        role:"system",
                        content:"You are a supportive Python assessment coach. Give concise, actionable feedback. Do not reveal hidden test inputs or provide a full solution. Never claim to execute code."
                    },
                    {
                        role:"user",
                        content:`Challenge: ${challenge.title}\nTask: ${challenge.prompt}\nScore: ${score}%. Checks passed: ${passed}/${checks.length}. Status: ${result.status}. Runtime feedback: ${String(result.stderr||"").slice(0,1000)}\nLearner code:\n${code.slice(0,5000)}\nGive 2-4 sentences of specific feedback and one next step.`
                    }]
                })
            });
            console.log(1, "Submit ai:", ai)
            if(ai.ok){
                const payload=await ai.json();
                aiFeedback=typeof payload?.choices?.[0]?.message?.content==="string"?payload.choices[0].message.content.slice(0,1800):""
            }
        }
        catch(e){
            console.warn("AI assessment feedback unavailable",e)
        }
    }
    
    const fallback=success?"All hidden tests passed. Great work!":result.status==="timeout"?"Your program exceeded the execution time limit.":result.status==="error"?"Your code raised an error. Review the traceback and try again.":`${passed} of ${checks.length} tests passed. Use a hint and revise your solution.`;
    const feedback=aiFeedback||fallback;
    const attempt=await prisma.assessmentAttempt.create({data:{userId:user.id,challengeId:challenge.id,topic:challenge.topic,score,passed:success,passedTests:passed,totalTests:checks.length,code:code.slice(0,12000),feedback:feedback.slice(0,3000)}});
    return Response.json({
        ok:true,
        attemptId:attempt.id,
        passed:success,
        score,
        checks,
        output:result.stdout||"",
        error:result.stderr||null,
        status:result.status,
        durationMs:result.duration_ms,
        feedback},
        {status:201});
 }
 catch(e){
    console.error("Assessment execution failed",e);
    return jsonError("Could not execute this submission. Check that the runner is running.",503)
}
}

