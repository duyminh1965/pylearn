import { getCurrentUser, jsonError } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { challenges } from "@/lib/assessments";
export const runtime="nodejs";
export async function POST(request:Request){
    
 const user=await getCurrentUser();
 if(!user)
    return jsonError("Sign in to submit an assessment.",401);
 let result:any;
 try{
    result=await request.json()
    }
catch{
    return jsonError("Invalid JSON request.")
    }
 const challenge=challenges.find(x=>x.id===result?.challengeId);
 
 if(!challenge)
    return jsonError("Unknown assessment."); 

 try{
    const code = result.code
    const output=result.output;
    console.log(101, output)
    const checks=challenge.tests.map((_,i)=>({name:`Test ${i+1}`,
        passed:output.includes(`__ACADEMY_TEST_${i}:PASS__`)}));
    const passed=checks.filter(x=>x.passed).length;
    const score=Math.round(passed/checks.length*100);
    const success=result.status==="success"&&passed===checks.length;
    let aiFeedback="";
    const apiKey=process.env.OPENAI_API_KEY;
    if(apiKey){
        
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
        output,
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

