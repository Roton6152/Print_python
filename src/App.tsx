/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Terminal, Code2, Settings, Play, Info, Layers } from "lucide-react";

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="min-h-screen p-6 md:p-12 flex items-center justify-center">
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 grid-rows-auto md:grid-rows-4 gap-4 w-full max-w-6xl h-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Hero Card */}
        <motion.div 
          className="bento-card md:col-span-2 md:row-span-1 bg-gradient-to-br from-[#1f2937] to-[#111827] border-[#3572A5]"
          variants={itemVariants}
        >
          <div>
            <div className="flex items-center gap-2 text-bento-muted text-xs font-semibold uppercase tracking-wider mb-2">
              <Terminal size={14} />
              Python Basics
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-bento-accent-yellow mb-4">
              পাইথন প্রিন্ট ফাংশন
            </h1>
            <p className="text-bento-text/80 leading-relaxed max-w-xl">
              পাইথনে কোনো ডেটা বা আউটপুট স্ক্রিনে দেখানোর জন্য <code className="text-bento-accent-blue bg-bento-bg px-1.5 py-0.5 rounded">print()</code> ফাংশন ব্যবহার করা হয়। এটি প্রোগ্রামিং শেখার প্রথম ধাপ।
            </p>
          </div>
        </motion.div>

        {/* Syntax Card */}
        <motion.div 
          className="bento-card md:col-span-1 md:row-span-1 bg-[#010409]"
          variants={itemVariants}
        >
          <div>
            <div className="flex items-center gap-2 text-bento-muted text-xs font-semibold uppercase tracking-wider mb-4">
              <Code2 size={14} />
              Basic Syntax
            </div>
            <div className="code-block mb-4">
              print(value, ..., sep=' ', end='\n')
            </div>
            <p className="text-xs text-bento-muted">
              ভ্যালু হলো যা আপনি প্রিন্ট করতে চান।
            </p>
          </div>
        </motion.div>

        {/* Parameters Card */}
        <motion.div 
          className="bento-card md:col-span-1 md:row-span-2"
          variants={itemVariants}
        >
          <div>
            <div className="flex items-center gap-2 text-bento-muted text-xs font-semibold uppercase tracking-wider mb-6">
              <Settings size={14} />
              Parameters
            </div>
            <div className="space-y-4">
              <div className="border-b border-bento-border pb-2">
                <span className="text-bento-accent-orange font-bold block">objects:</span>
                <span className="text-sm text-bento-muted">যা প্রিন্ট হবে</span>
              </div>
              <div className="border-b border-bento-border pb-2">
                <span className="text-bento-accent-orange font-bold block">sep:</span>
                <span className="text-sm text-bento-muted">একাধিক মানের মাঝে কী থাকবে (Default: space)</span>
              </div>
              <div className="border-b border-bento-border pb-2">
                <span className="text-bento-accent-orange font-bold block">end:</span>
                <span className="text-sm text-bento-muted">শেষে কী যুক্ত হবে (Default: newline)</span>
              </div>
              <div>
                <span className="text-bento-accent-orange font-bold block">flush:</span>
                <span className="text-sm text-bento-muted">বাফার দ্রুত খালি করার জন্য</span>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <span className="bg-[#3572A5] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase">
              Core Function
            </span>
          </div>
        </motion.div>

        {/* Example Card */}
        <motion.div 
          className="bento-card md:col-span-2 md:row-span-2"
          variants={itemVariants}
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 text-bento-muted text-xs font-semibold uppercase tracking-wider mb-4">
              <Play size={14} />
              Code & Execution
            </div>
            <h2 className="text-2xl font-bold text-bento-accent-blue mb-4">ব্যবহারিক উদাহরণ</h2>
            
            <div className="flex-grow space-y-4">
              <div className="code-block whitespace-pre">
                {`# টেক্সট এবং ভেরিয়েবল প্রিন্ট\nname = "Python"\nprint("Hello", name, sep=" - ")\n\n# এন্ড প্যারামিটার ব্যবহার\nprint("Welcome", end="!")`}
              </div>
              
              <div className="bg-[#1f2937] p-4 rounded-xl border border-bento-border/50">
                <div className="text-[10px] text-bento-muted font-bold uppercase mb-2 flex items-center gap-1">
                  <Terminal size={10} />
                  Output
                </div>
                <div className="font-mono text-bento-accent-green text-sm leading-relaxed">
                  Hello - Python<br />
                  Welcome!
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer Stats Card */}
        <motion.div 
          className="bento-card md:col-span-3 md:row-span-1 flex-row items-center justify-around bg-[#010409] border-dashed"
          variants={itemVariants}
        >
          <div className="text-center">
            <div className="text-bento-muted text-[10px] font-bold uppercase tracking-widest mb-1">Version</div>
            <div className="text-2xl font-bold">3.12+</div>
          </div>
          <div className="h-8 w-px bg-bento-border hidden md:block"></div>
          <div className="text-center">
            <div className="text-bento-muted text-[10px] font-bold uppercase tracking-widest mb-1">Category</div>
            <div className="text-2xl font-bold text-bento-accent-blue">Built-in</div>
          </div>
          <div className="h-8 w-px bg-bento-border hidden md:block"></div>
          <div className="text-center">
            <div className="text-bento-muted text-[10px] font-bold uppercase tracking-widest mb-1">Difficulty</div>
            <div className="text-2xl font-bold text-bento-accent-green">Beginner</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
