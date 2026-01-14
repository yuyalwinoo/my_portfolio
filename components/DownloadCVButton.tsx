"use client";

import { Button } from "@/components/ui/button"; // or wherever your Button is from

export default function DownloadCVButton() {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "https://flowcv.com/resume/q1enr7146a"; // 🔁 Replace with your real FlowCV link
    link.download = "My_Resume.pdf"; // Optional file name
    link.target = "_blank";
    link.click();
  };

  return (
    <Button onClick={handleDownload}>
      Download CV
    </Button>
  );
}
