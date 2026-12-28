"use client";

import { QRCodeSVG } from "qrcode.react";

export default function TicketQr({ value, size = 140 }) {
  return <QRCodeSVG value={value} size={size} />;
}