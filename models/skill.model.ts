import { Schema, model, models } from "mongoose";
import {
  SKILL_CATEGORY_VALUES,
  type SkillCategory,
} from "../src/lib/skill-categories";

export interface ISkill {
  _id?: string;
  skillCategory: SkillCategory | string;
  skillName: string;
  priority: number;
}

const skillSchema = new Schema<ISkill>(
  {
    skillCategory: {
      type: String,
      required: true,
      enum: SKILL_CATEGORY_VALUES,
    },
    skillName: {
      type: String,
      required: true,
      trim: true,
    },
    priority: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Skill = models.Skill || model<ISkill>("Skill", skillSchema);

export default Skill;
