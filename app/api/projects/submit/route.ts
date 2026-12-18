import { getCurrentUser, jsonError } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { projects } from "@/lib/assessments";
export const runtime="nodejs";

export async function POST(request:Request){
    const user=await getCurrentUser();

    if(!user)
        return jsonError("Sign in to submit a project.",401);

    let result:any;
 
    try{
        result=await request.json()
    }
    catch{
        return jsonError("Invalid JSON request.")
    }

    const project=projects.find(x=>x.id===result?.projectId);
    const code=result?.code;

    if(!project)
        return jsonError("Unknown project.");

    if(typeof code!=="string"||!code.trim()||code.length>20000)
        return jsonError("Submit code between 1 and 20,000 characters.");

    //const runner=(process.env.RUNNER_API_URL||"http://localhost:8000").replace(/\/$/,"");
    const harness=`\n\n# --- Academy project acceptance checks ---\nimport contextlib as _ctx, io as _io\n_academy_ns = {"__name__": "__main__"}\nwith _ctx.redirect_stdout(_io.StringIO()), _ctx.redirect_stderr(_io.StringIO()):\n    exec(compile(${JSON.stringify(code)}, "<learner-submission>", "exec"), _academy_ns, _academy_ns)\n${project.tests.map((t,i)=>`try:\n    exec(${JSON.stringify(t)}, _academy_ns, _academy_ns)\n    print("__ACADEMY_PROJECT_${i}:PASS__")\nexcept Exception as exc:\n    print("__ACADEMY_PROJECT_${i}:FAIL__", type(exc).__name__, str(exc))`).join("\n")}`;

    try{
        //const passed=checks.filter(x=>x.passed).length;
        //const score=Math.round(passed/checks.length*100);
        //const success=result.status==="success"&&passed===checks.length;
        let aiFeedback="";
        /* const response=await fetch(`${runner}/api/run`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({code:code+harness}),
            signal:AbortSignal.timeout(12000)
        }); */
        
        /* if(!response.ok)
            return jsonError("The Python runner is unavailable.",503);
        const result=await response.json();
        
        if(result.status==="not_configured")
            return jsonError("Python execution is not configured.",503); */
        const output=result.output;
        console.log(101, output)
        const checks = project.tests.map((_, i) => ({
                name: `Test ${i + 1}`,
                passed: output.includes(`__ACADEMY_PROJECT_${i}:PASS__`)
            }));        
        //const passed=project.tests.filter((_,i)=>output.includes(`__ACADEMY_PROJECT_${i}:PASS__`)).length;
        const passed=checks.filter(x=>x.passed).length;
        const score=Math.round(passed/checks.length*100);
        //const score=Math.round(passed/project.tests.length*100);
        //const success=result.status==="success"&&passed===project.tests.length;
        const success=result.status==="success"&&passed===checks.length;
        let feedback=success?"Project acceptance checks passed!":`${passed} of ${project.tests.length} checks passed. Keep iterating.`;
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
                            max_tokens:300,
                            messages:[{
                                role:"system",
                                content:"You are a constructive Python project reviewer. Give concise, specific feedback and one next improvement. Do not reveal hidden tests or provide a complete replacement solution. Never claim to execute code."
                            },
                            {
                                role:"user",
                                content:`Project: ${project.title}\nBrief: ${project.brief}\nRequirements: ${project.requirements.join("; ")}\nAcceptance checks passed: ${passed}/${project.tests.length}.\nLearner code:\n${code.slice(0,6000)}\nGive 3-5 sentences of actionable feedback.`
                            }
                        ]
                    })});
                    
                    if(ai.ok){
                        const payload=await ai.json();
                        if(typeof payload?.choices?.[0]?.message?.content==="string"&&payload.choices[0].message.content.trim())feedback=payload.choices[0].message.content.slice(0,2000)}
                    }
                    catch(e){
                        console.warn("AI project feedback unavailable",e)
                    }
                }
                
                const submission=await prisma.projectSubmission.create({data:{userId:user.id,projectId:project.id,code:code.slice(0,20000),score,passed:success,passedTests:passed,totalTests:project.tests.length,feedback:feedback.slice(0,3000)}});
                
                return Response.json({
                    ok:true,
                    submissionId:submission.id,
                    passed:success,
                    score,
                    passedTests:passed,
                    totalTests:project.tests.length,
                    output,
                    error:result.stderr||null,
                    feedback
                },{
                    status:201
                })
            }
    catch(e){
        console.error("Project execution failed",e);
        return jsonError("Could not execute the project. Check the runner service.",503)
    }
}
