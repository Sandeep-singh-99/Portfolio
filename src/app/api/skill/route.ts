import { NextRequest, NextResponse } from "next/server";
import { ConnectDB } from "../../../../lib/db";
import { revalidatePath } from "next/cache";
import Skill from "../../../../models/skill.model";
import { SKILL_CATEGORY_VALUES } from "@/lib/skill-categories";

export async function POST(req: NextRequest) {
    try {
        await ConnectDB();

        const body = await req.json();
        const skillCategory = typeof body.skillCategory === "string" ? body.skillCategory.trim() : "";
        const skillName = typeof body.skillName === "string" ? body.skillName.trim() : "";

        if (!skillName) {
            return NextResponse.json({ error: "Skill name is required" }, { status: 400 });
        }
        if (!skillCategory || !SKILL_CATEGORY_VALUES.includes(skillCategory)) {
            return NextResponse.json({ error: "Invalid skill category" }, { status: 400 });
        }

        const newSkill = await Skill.create({
            skillCategory,
            skillName,
        });

        revalidatePath("/admin-panel/skill");
        revalidatePath("/skill");
        revalidatePath("/");
        return NextResponse.json({ data: newSkill }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Failed to create skill" }, { status: 500 });
    }
}