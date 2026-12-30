"use client";

import dynamic from "next/dynamic";
import { Defer } from "@/components/ui/defer";
import { Skeleton } from "@/components/ui/skeleton";

// Each playground is its own chunk and mounts only near the viewport, so none of them cost the first paint.
const fallback = (h: number) => function Fallback() { return <Skeleton className="w-full" style={{ height: h }} />; };
const Classifier = dynamic(() => import("./classifier").then((m) => m.ClassifierPlayground), { loading: fallback(560) });
const Regression = dynamic(() => import("./regression").then((m) => m.RegressionPlayground), { loading: fallback(520) });
const KMeans = dynamic(() => import("./kmeans").then((m) => m.KMeansPlayground), { loading: fallback(520) });
const Phishing = dynamic(() => import("./phishing").then((m) => m.PhishingLab), { loading: fallback(520) });
const DigitRecognizer = dynamic(() => import("./digit").then((m) => m.DigitRecognizerLab), { loading: fallback(520) });

export const LazyClassifier = ({ compact }: { compact?: boolean }) => (
  <Defer height={compact ? 560 : 620}>
    <Classifier compact={compact} />
  </Defer>
);
export const LazyRegression = () => (
  <Defer height={520}>
    <Regression />
  </Defer>
);
export const LazyKMeans = () => (
  <Defer height={520}>
    <KMeans />
  </Defer>
);
export const LazyPhishing = () => (
  <Defer height={520}>
    <Phishing />
  </Defer>
);
export const LazyDigitRecognizer = ({ compact }: { compact?: boolean }) => (
  <Defer height={compact ? 520 : 620}>
    <DigitRecognizer compact={compact} />
  </Defer>
);
