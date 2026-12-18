"use server"
//import { getCurrentUser, jsonError } from "@/lib/auth";
import { prisma } from "@/lib/prisma";


export async function assessmentSave(userId: string, challengeId: string, topic: string, score: number, passed1: boolean,
    passedTests:number, totalTests:number, code: string, feedback:string
) {
  
  try {
    console.log(2212)
    const attempt= await prisma.assessmentAttempt.create({data:{userId, challengeId,topic,
        score,passed:passed1,passedTests,totalTests,code,feedback}});
        console.log(2212, attempt.id)
        
    return attempt.id  ;
  } catch (error) {
    console.error("Progress write failed", error);
    return  "500";
  }
}
