"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Logo() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Image src="/logo-dark.png" alt="logo" width={64} height={64} priority/>;
  }

  const logoSrc = theme === "dark" ? "/logo-light.png" : "/logo-dark.png";

  return <Link href="/"><Image src={logoSrc} alt="logo" width={100} height={70} /></Link>;
}
