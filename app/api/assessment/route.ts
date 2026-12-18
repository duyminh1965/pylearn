import { getCurrentUser, jsonError } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { challenges, projects } from "@/lib/assessments";
export async function GET() {
 const user=await getCurrentUser(); 
 if(!user) 
    return jsonError("Sign in to access assessments.",401);
 try { 
    const attempts=await prisma.assessmentAttempt.findMany({where:{userId:user.id},orderBy:{createdAt:"desc"},take:50,select:{id:true,challengeId:true,topic:true,score:true,passed:true,passedTests:true,totalTests:true,createdAt:true}}); 
    
    const submissions=await prisma.projectSubmission.findMany({where:{userId:user.id},orderBy:{createdAt:"desc"},take:20,select:{id:true,projectId:true,score:true,passed:true,passedTests:true,totalTests:true,createdAt:true}}); 
    return Response.json({challenges:challenges.map(({solutionNotes,...x})=>x),projects,attempts,submissions}); }
 catch(e){
    console.error("Assessment history failed",e);
    return jsonError("Unable to load assessment data.",500);
}
}
