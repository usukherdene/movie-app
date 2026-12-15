"use client";

import { Camera, ScanLine } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type DetectedCode = {
  rawValue: string;
};

type Detector = {
  detect: (video: HTMLVideoElement) => Promise<DetectedCode[]>;
};

type DetectorConstructor = new (options?: {
  formats: string[];
}) => Detector;

type WindowWithDetector = Window & {
  BarcodeDetector?: DetectorConstructor;
};

export function Scanner() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const frameRef = useRef<number | null>(null);
  const scanningRef = useRef(false);

  const [isScanning, setIsScanning] = useState(false);
  const [status, setStatus] = useState("");

  const stopCamera = useCallback(() => {
    scanningRef.current = false;

    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setIsScanning(false);
  }, []);

  useEffect(() => {
    return () => {
      scanningRef.current = false;

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }

      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const openCheckInPage = (rawValue: string) => {
    try {
      const scannedUrl = new URL(rawValue, window.location.origin);
      const match = scannedUrl.pathname.match(
        /^\/scan\/check-in\/([a-f0-9-]{36})\/?$/i,
      );

      if (!match) {
        setStatus("This QR is not a valid Box Office ticket.");
        stopCamera();
        return;
      }

      stopCamera();
      router.push(`/scan/check-in/${encodeURIComponent(match[1])}`);
    } catch {
      setStatus("Could not read the ticket link.");
      stopCamera();
    }
  };

  const enableCamera = async () => {
    setStatus("");

    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("Camera access requires HTTPS or localhost.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: "environment" } },
      });

      streamRef.current = stream;

      if (!videoRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        setStatus("Camera preview is unavailable.");
        return;
      }

      videoRef.current.srcObject = stream;
      await videoRef.current.play();

      setIsScanning(true);
      scanningRef.current = true;

      const DetectorClass = (window as WindowWithDetector).BarcodeDetector;

      if (!DetectorClass) {
        setStatus(
          "Camera is on, but QR scanning is not supported in this browser.",
        );
        return;
      }

      const detector = new DetectorClass({ formats: ["qr_code"] });

      const scanFrame = async () => {
        if (!scanningRef.current) return;

        const video = videoRef.current;

        if (video && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
          try {
            const codes = await detector.detect(video);

            if (codes[0]?.rawValue) {
              openCheckInPage(codes[0].rawValue);
              return;
            }
          } catch {
            setStatus("Could not read the QR code.");
            stopCamera();
            return;
          }
        }

        if (scanningRef.current) {
          frameRef.current = requestAnimationFrame(() => {
            void scanFrame();
          });
        }
      };

      frameRef.current = requestAnimationFrame(() => {
        void scanFrame();
      });
    } catch {
      stopCamera();
      setStatus("Camera access was denied or unavailable.");
    }
  };

  return (
    <section className="mx-auto w-full max-w-[512px] px-5 pb-20 pt-14">
      <p className="text-[10px] tracking-[2px] text-[#171717] dark:text-[#E7E5E4]">
        CINEMA ENTRANCE
      </p>

      <h1 className="mt-2 text-[36px] font-bold leading-[40px] text-[#0A0A0A] dark:text-[#FAFAFA]">
        Scan. Check. Enjoy.
      </h1>

      <p className="mt-3 text-[14px] leading-[18px] text-[#737373] dark:text-[#A1A1A1]">
        Scan a guest&apos;s ticket to view their booking. Staff PIN is required
        to check in.
      </p>

      <div className="mx-auto mt-8 w-full max-w-[472px] rounded-[18px] border border-[#E5E5E5] bg-white p-6 dark:border-[#525252] dark:bg-[#171717]">
        <div className="relative h-[288px] overflow-hidden rounded-[14px] bg-black">
          <video
            ref={videoRef}
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          />

          {!isScanning && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <ScanLine
                size={60}
                strokeWidth={2}
                className="text-[#71717B]"
              />
              <p className="mt-4 text-center text-[12px] text-[#71717B]">
                Position the ticket QR inside the frame
              </p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={isScanning ? stopCamera : enableCamera}
          className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[#171717] text-[14px] font-medium text-white dark:bg-[#E5E5E5] dark:text-[#171717]"
        >
          {!isScanning && <Camera size={16} />}
          {isScanning ? "Stop camera" : "Enable camera"}
        </button>

        {(status || !isScanning) && (
          <p
            role="status"
            className="mt-4 min-h-10 text-[12px] leading-4 text-[#737373] dark:text-[#A1A1A1]"
          >
            {status ||
              "Camera access requires HTTPS or localhost. Scan only Box Office tickets. The camera stops after a successful scan."}
          </p>
        )}
      </div>
    </section>
  );
}