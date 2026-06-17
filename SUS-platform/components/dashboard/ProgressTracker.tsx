"use client";

import { motion } from "framer-motion";
import { LearningPath } from "@/lib/mock-data";

interface ProgressTrackerProps {
  paths: LearningPath[];
}

export function ProgressTracker({ paths }: ProgressTrackerProps) {
  if (paths.length === 0) {
    return (
      <p className="text-[14px] text-[#888] text-center py-6">No active learning paths yet.</p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {paths.map((path, i) => (
        <motion.div
          key={path.id}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 + 0.2 }}
          className="sus-card-sm p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[15px] font-bold text-[#222]">{path.skill}</p>
              <p className="text-[12px] text-[#888] mt-0.5">
                {path.sessions} of {path.totalSessions} sessions
              </p>
            </div>
            <span className="text-[16px] font-black text-[#2D6A4F] tabular-nums">
              {path.progress}%
            </span>
          </div>

          <div className="sus-progress-bar">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${path.progress}%` }}
              transition={{ duration: 1, delay: i * 0.15 + 0.3 }}
              className="sus-progress-fill"
            />
          </div>
          <p className="text-right text-[12px] font-bold text-[#555] mt-2">{path.progress}% Complete</p>
        </motion.div>
      ))}
    </div>
  );
}
