"use client";

import { motion, type Variants } from "framer-motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** من الأسفل = من تحت، من الأعلى = من فوق */
  direction?: "up" | "down" | "left" | "right" | "none";
  /** مسافة الحركة الأولية (بكسل) */
  distance?: number;
  /** تأخير قبل بدء الأنيميشن (ثانية) */
  delay?: number;
  /** نسبة ظهور العنصر في الشاشة لبدء الأنيميشن (0–1)، مثلاً 0.2 = 20% */
  amount?: number;
  /** تشغيل الأنيميشن مرة واحدة فقط */
  once?: boolean;
  /** مدة الأنيميشن (ثانية) */
  duration?: number;
  /** تأخير بين العناصر لو استخدمت stagger في الأب */
  stagger?: number;
};

const defaultVariants: Variants = {
  hidden: (custom: { direction: Props["direction"]; distance: number }) => {
    const d = custom.distance;
    switch (custom.direction) {
      case "up":
        return { opacity: 0, y: d };
      case "down":
        return { opacity: 0, y: -d };
      case "left":
        return { opacity: 0, x: d };
      case "right":
        return { opacity: 0, x: -d };
      default:
        return { opacity: 0 };
    }
  },
  visible: () => ({
    opacity: 1,
    y: 0,
    x: 0,
  }),
};

export default function AnimateInView({
  children,
  className = "",
  direction = "up",
  distance = 28,
  delay = 0,
  amount = 0.2,
  once = true,
  duration = 0.6,
}: Props) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={defaultVariants}
      custom={{ direction, distance }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {children}
    </motion.div>
  );
}

/** للاستخدام مع stagger: الأب يحدد staggerChildren وكل طفل يستخدم هذا. مرّر custom={0.1} للأب */
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (custom: number = 0.1) => ({
    opacity: 1,
    transition: {
      staggerChildren: typeof custom === "number" ? custom : 0.1,
      delayChildren: 0.05,
    },
  }),
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};
