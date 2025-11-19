"use client";

import { useEffect } from "react";

export default function DevToolsBlocker() {
  useEffect(() => {
    // Chỉ chạy trên desktop, không chạy trên mobile
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    ) || window.innerWidth <= 768;

    if (isMobile) {
      return; // Không chạy trên mobile
    }

    let devtools = { open: false };
    const threshold = 160;

    // Disable right click
    const preventContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    // Disable keyboard shortcuts
    const preventKeyboard = (e: KeyboardEvent) => {
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J" || e.key === "C")) ||
        (e.ctrlKey && e.key === "U") ||
        (e.ctrlKey && e.shiftKey && e.key === "K")
      ) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    };

    const checkDevTools = () => {
      const widthThreshold = window.outerWidth - window.innerWidth > threshold;
      const heightThreshold = window.outerHeight - window.innerHeight > threshold;

      if (widthThreshold || heightThreshold) {
        if (!devtools.open) {
          devtools.open = true;
          // Clear console và hiển thị warning
          console.clear();
          console.log("%cStop!", "color: red; font-size: 50px; font-weight: bold;");
          console.log(
            "%cThis is a browser feature intended for developers. If someone told you to copy-paste something here, it is a scam and will give them access to your account.",
            "color: red; font-size: 16px;"
          );
        }
      } else {
        devtools.open = false;
      }
    };

    // Thêm event listeners
    document.addEventListener("contextmenu", preventContextMenu);
    document.addEventListener("keydown", preventKeyboard);

    // Kiểm tra ban đầu
    checkDevTools();

    // Kiểm tra khi resize
    window.addEventListener("resize", checkDevTools);

    // Kiểm tra định kỳ
    const interval = setInterval(checkDevTools, 500);

    // Cleanup
    return () => {
      document.removeEventListener("contextmenu", preventContextMenu);
      document.removeEventListener("keydown", preventKeyboard);
      window.removeEventListener("resize", checkDevTools);
      clearInterval(interval);
    };
  }, []);

  return null;
}

