"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useMemo, useRef, useState } from "react";

// ============================================================================
// CONSTANTS & TYPES
// ============================================================================

const WHATSAPP_NUMBER = "919478585383";
const DEFAULT_WA_MSG =
  "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ COMBO APP (ਚਮਕੌਰ ਸਾਹਿਬ) ਤੋਂ ਸੇਮ ਡੇ ਡਿਲੀਵਰੀ ਆਰਡਰ ਲਿਖਵਾਉਣਾ ਹੈ।";
const MK_STORAGE_KEY = "combo_app_monthly_kirana_v1";

interface FoodItem {
  label: string;
  orderName: string;
  imgUrl: string;
  fallbackText: string;
}

interface BudgetChip {
  id: string;
  label: string;
  active: boolean;
  icon: React.ReactNode;
}

interface KiranaItem {
  id: number;
  title: string;
  qty: string;
  rate: number;
  available: boolean;
  note: string;
}

interface MkState {
  orderId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerNote: string;
  discount: number;
  deliveryCharge: number;
  items: KiranaItem[];
  nextId: number;
}

interface SharePayloadItem {
  t: string;
  q: string;
  r: number;
  ok: number;
  m: string;
}

interface SharePayload {
  id: string;
  n: string;
  p: string;
  a: string;
  nt: string;
  d: number;
  dc: number;
  it: SharePayloadItem[];
}

interface ComboItem {
  title: string;
  category: string;
  items: string;
  mrp: string;
  price: string;
  badge: string;
  bg: string;
  svg: React.ReactNode;
}

interface ModalItem {
  emoji?: string;
  img?: string;
  fallback?: string;
  name: string;
  tag?: string;
  waMsg?: string;
  url?: string;
}

interface AppCategoryData {
  title: string;
  subtitle: string;
  headerGradient: string;
  notice: string;
  items: ModalItem[];
  footerWaLabel: string;
  footerWaMsg: string;
  footerJumpLabel?: string;
  footerJumpHref?: string;
}

type AppCategoryKey =
  | "daily"
  | "fastfood"
  | "kirana"
  | "cosmetic"
  | "property"
  | "udyam"
  | "insurance"
  | "pancard"
  | "bijli"
  | "service"
  | "carwash"
  | "more";

type MkTab = "customer" | "shopkeeper" | "confirm";

interface ToastState {
  message: string;
  type: "success" | "error" | "info";
}

// ============================================================================
// EMBEDDED 4D DESIGN CSS (Self-Contained — Works on Tailwind v3 & v4)
// ============================================================================

const COMBO_4D_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Baloo+Paaji+2:wght@500;700;800&display=swap');

:root {
  --ribbon-bg: linear-gradient(100deg, #0F172A 0%, #1E3A8A 36%, #1E40AF 58%, #C2410C 88%, #EA580C 100%);
  --bezel-bg: linear-gradient(180deg, #FEF08A 0%, #FACC15 38%, #EA580C 100%);
  --parshawa-4d:
    0 5px 0 #172554,
    -6px 12px 20px -10px rgba(30, 64, 175, 0.42),
    6px 12px 20px -10px rgba(234, 88, 12, 0.40);
  --parshawa-tile:
    0 4px 0 #172554,
    -4px 9px 14px -8px rgba(30, 64, 175, 0.34),
    4px 9px 14px -8px rgba(234, 88, 12, 0.32);
  --parshawa-sm:
    0 2.5px 0 #172554,
    -2px 5px 10px -6px rgba(30, 64, 175, 0.32),
    2px 5px 10px -6px rgba(234, 88, 12, 0.28);
}

html, body {
  margin: 0;
  padding: 0;
  width: 100%;
}

body {
  overflow-x: clip;
  font-family: "Baloo Paaji 2", system-ui, -apple-system, sans-serif;
  background-color: #EDF2FF;
  background-image:
    radial-gradient(ellipse 92% 460px at 50% 0%, rgba(37, 99, 235, 0.16) 0%, rgba(237, 242, 255, 0) 72%),
    radial-gradient(ellipse 68% 360px at 94% 210px, rgba(249, 115, 22, 0.13) 0%, rgba(237, 242, 255, 0) 68%),
    radial-gradient(ellipse 64% 320px at 6% 360px, rgba(250, 204, 21, 0.14) 0%, rgba(237, 242, 255, 0) 68%);
  background-repeat: no-repeat;
  color: #0F172A;
  -webkit-tap-highlight-color: transparent;
  -webkit-overflow-scrolling: touch;
}

.combo-root {
  font-family: "Baloo Paaji 2", system-ui, -apple-system, sans-serif;
  overflow-x: clip;
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.card-4d {
  box-shadow: var(--parshawa-tile);
  transition: transform 0.14s ease;
}
.card-4d:active {
  transform: translateY(1.5px) scale(0.992);
}

.card-panel {
  box-shadow: var(--parshawa-4d);
}

.text-4d-white {
  text-shadow: 0 1.5px 0 rgba(15, 23, 42, 0.56);
}

.top-offer-bar {
  position: relative;
  background: var(--ribbon-bg);
  box-shadow:
    0 3px 0 #172554,
    0 7px 14px -6px rgba(15, 23, 42, 0.55);
}
.top-offer-bar::before {
  content: "";
  position: absolute;
  inset: 0 0 52% 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}

.text-4d-pop {
  letter-spacing: 0.015em;
  text-shadow:
    0 1px 0 #0F172A,
    0 2px 0 #172554,
    0 3px 0 rgba(15, 23, 42, 0.78),
    0 4.5px 7px rgba(2, 6, 23, 0.65);
}

.text-4d-50 {
  display: inline-block;
  color: #FFFFFF;
  font-size: 1.48em;
  font-weight: 800;
  line-height: 0.96;
  letter-spacing: -0.01em;
  margin: 0 2px;
  padding: 1px 5px 2px;
  border-radius: 7px;
  background: linear-gradient(180deg, #FB923C 0%, #EA580C 100%);
  border: 1.5px solid #FEF08A;
  vertical-align: -1.5px;
  text-shadow:
    0 1px 0 #7C2D12,
    0 2px 0 #431407,
    0 3.5px 5px rgba(2, 6, 23, 0.65);
  box-shadow:
    0 2.5px 0 #172554,
    0 5px 10px -2px rgba(2, 6, 23, 0.60);
  transform: translateY(-0.5px);
}
.text-4d-50-pct {
  font-size: 0.68em;
  font-weight: 800;
  vertical-align: 0.16em;
  margin-left: 0.5px;
}

.badge-4d-same-day {
  position: relative;
  background: linear-gradient(180deg, #FB923C 0%, #F97316 48%, #EA580C 100%);
  border-style: solid;
  border-width: 2px;
  border-color: #FEF08A #FDBA74 #7C2D12 #FDBA74;
  box-shadow:
    0 4.5px 0 #172554,
    -6px 11px 18px -6px rgba(30, 64, 175, 0.48),
    6px 11px 18px -6px rgba(234, 88, 12, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.48);
}
.badge-4d-same-day::before {
  content: "";
  position: absolute;
  inset: 0 0 50% 0;
  border-radius: 9999px 9999px 18px 18px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}
.text-4d-same-day {
  position: relative;
  z-index: 10;
  display: inline-block;
  color: #FFFFFF;
  letter-spacing: 0.025em;
  text-shadow:
    0 1px 0 #7C2D12,
    0 2px 0 #172554,
    0 3px 0 rgba(15, 23, 42, 0.78),
    0 5px 8px rgba(2, 6, 23, 0.58);
  transform: translateY(-0.5px);
}

.nav-panel-3d {
  background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFF 56%, #E2E8F0 100%);
  border-bottom: 2.5px solid #FACC15;
  box-shadow:
    inset 0 1.5px 0 rgba(255, 255, 255, 1),
    inset 0 -1px 0 rgba(254, 240, 138, 0.85),
    0 4px 0 #172554,
    -6px 11px 18px -8px rgba(30, 64, 175, 0.44),
    6px 11px 18px -8px rgba(234, 88, 12, 0.40);
}
.nav-panel-3d::before {
  content: "";
  position: absolute;
  inset: 0 0 54% 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}

.nav-logo-3d {
  position: relative;
  overflow: hidden;
  background: var(--ribbon-bg);
  border-style: solid;
  border-width: 1.5px;
  border-color: #FEF08A #FACC15 #0F172A #FACC15;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.48),
    0 3.5px 0 #172554,
    -3px 7px 11px -4px rgba(30, 64, 175, 0.48),
    3px 7px 11px -4px rgba(234, 88, 12, 0.42);
  transform: translateY(-1px);
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}
.nav-logo-3d::before {
  content: "";
  position: absolute;
  inset: 0 0 50% 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.36) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}
.nav-logo-3d:active {
  transform: translateY(1.5px);
  box-shadow: 0 1.5px 0 #172554;
}

.nav-brand-combo-3d {
  display: inline-block;
  color: #1E40AF;
  letter-spacing: 0.015em;
  text-shadow:
    0 1px 0 #172554,
    0 2px 0 #0F172A,
    0 4px 6px rgba(15, 23, 42, 0.30);
  transform: translateY(-1px);
}
.nav-brand-app-3d {
  display: inline-block;
  color: #F97316;
  letter-spacing: 0.015em;
  text-shadow:
    0 1px 0 #C2410C,
    0 2px 0 #7C2D12,
    0 4px 6px rgba(124, 45, 18, 0.32);
  transform: translateY(-1px);
}

.nav-btn-3d {
  position: relative;
  overflow: hidden;
  border-style: solid;
  border-width: 1.5px;
  color: #FFFFFF;
  transform: translateY(-1px);
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}
.nav-btn-3d::before {
  content: "";
  position: absolute;
  inset: 0 0 50% 0;
  border-radius: 9999px 9999px 12px 12px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.38) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}
.nav-btn-3d:active {
  transform: translateY(2px);
  box-shadow: 0 1.5px 0 #0F172A;
}
.nav-btn-kirana-3d {
  background: linear-gradient(180deg, #34D399 0%, #059669 52%, #047857 100%);
  border-color: #D1FAE5 #6EE7B7 #064E3B #6EE7B7;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.50),
    0 3.5px 0 #064E3B,
    0 7px 12px -4px rgba(4, 120, 87, 0.52);
}
.nav-btn-order-3d {
  background: linear-gradient(180deg, #FDBA74 0%, #F97316 44%, #EA580C 100%);
  border-color: #FEF08A #FDBA74 #7C2D12 #FDBA74;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.52),
    0 3.5px 0 #172554,
    -3px 7px 12px -4px rgba(30, 64, 175, 0.36),
    3px 7px 12px -4px rgba(234, 88, 12, 0.55);
}
.nav-btn-text-3d {
  position: relative;
  z-index: 10;
  letter-spacing: 0.015em;
  text-shadow:
    0 1px 0 rgba(15, 23, 42, 0.72),
    0 2px 3px rgba(2, 6, 23, 0.45);
}

.btn-glossy {
  position: relative;
  overflow: hidden;
  transition: transform 0.12s ease;
}
.btn-glossy:active {
  transform: translateY(2px);
}

.ribbon-4d-btn,
.btn-4d {
  position: relative;
  overflow: hidden;
  color: #FFFFFF;
  border-style: solid;
  border-width: 1.5px;
  border-color: rgba(254, 240, 138, 0.72) rgba(250, 204, 21, 0.55) rgba(234, 88, 12, 0.65) rgba(250, 204, 21, 0.55);
  background: linear-gradient(180deg, #3B82F6 0%, #1D4ED8 58%, #1E3A8A 100%);
  text-shadow: 0 1px 0 rgba(15, 23, 42, 0.36);
  box-shadow: var(--parshawa-tile);
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}
.btn-4d {
  border-width: 2px;
  box-shadow: var(--parshawa-4d);
}
.ribbon-4d-btn::before,
.btn-4d::before {
  content: "";
  position: absolute;
  inset: 0 0 52% 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}
.ribbon-4d-btn:active,
.btn-4d:active {
  transform: translateY(2.5px);
  box-shadow: 0 2px 0 #172554;
}

.btn-4d-blue {
  background: linear-gradient(180deg, #3B82F6 0%, #2563EB 52%, #1E40AF 100%);
  border-color: #BFDBFE #60A5FA #1E3A8A #60A5FA;
}
.btn-4d-teal {
  background: linear-gradient(180deg, #14B8A6 0%, #0F766E 52%, #15803D 100%);
  border-color: #99F6E4 #2DD4BF #065F46 #2DD4BF;
}
.btn-4d-green {
  background: linear-gradient(180deg, #22C55E 0%, #16A34A 55%, #15803D 100%);
  border-color: #BBF7D0 #4ADE80 #14532D #4ADE80;
}
.btn-4d-orange {
  background: linear-gradient(180deg, #FB923C 0%, #F97316 52%, #EA580C 100%);
  border-color: #FEF08A #FDBA74 #C2410C #FDBA74;
}
.btn-4d-pink {
  background: linear-gradient(180deg, #F472B6 0%, #DB2777 56%, #9D174D 100%);
  border-color: #FBCFE8 #F472B6 #831843 #F472B6;
}
.btn-4d-cyan {
  background: linear-gradient(180deg, #38BDF8 0%, #0284C7 56%, #0369A1 100%);
  border-color: #BAE6FD #38BDF8 #075985 #38BDF8;
}
.btn-4d-amber {
  background: linear-gradient(180deg, #FBBF24 0%, #F59E0B 56%, #D97706 100%);
  border-color: #FEF3C7 #FCD34D #B45309 #FCD34D;
}
.btn-4d-indigo {
  background: linear-gradient(180deg, #818CF8 0%, #4F46E5 56%, #3730A3 100%);
  border-color: #C7D2FE #818CF8 #312E81 #818CF8;
}

.ribbon-4d-pill {
  position: relative;
  display: inline-flex;
  align-items: center;
  background: #FFFFFF;
  color: #172554;
  border: 1.5px solid #FACC15;
  box-shadow: var(--parshawa-sm);
}

.glass-pill-4d {
  position: relative;
  background: #FFFFFF;
  color: #0F172A;
  border: 1.5px solid #FACC15;
  box-shadow: var(--parshawa-sm);
}

.chip-4d {
  position: relative;
  background: #FFFFFF;
  color: #1E3A8A;
  border: 1px solid #CBD5E1;
  box-shadow: var(--parshawa-sm);
}

.badge-4d-gold {
  background: linear-gradient(180deg, #FEF08A 0%, #FACC15 55%, #D97706 100%);
  border: 1.5px solid #FFFFFF;
  box-shadow: var(--parshawa-sm);
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.72);
}

.banner-4d-ribbon {
  position: relative;
  background: var(--bezel-bg);
  box-shadow: var(--parshawa-4d);
}
.banner-4d-ribbon-inner {
  position: relative;
  overflow: hidden;
  background: var(--ribbon-bg);
}
.banner-4d-ribbon-inner::before {
  content: "";
  position: absolute;
  inset: 0 0 54% 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}

.food-express-card,
.callback-dock-4d {
  position: relative;
  background: var(--bezel-bg);
  box-shadow: var(--parshawa-4d);
}
.food-express-inner,
.callback-dock-inner {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #FFFDF8 0%, #FFFFFF 64%, #F4F7FF 100%);
}

.food-tile {
  position: relative;
  overflow: hidden;
  background: #FFFFFF;
  border-style: solid;
  border-width: 1.5px;
  border-color: #FEF08A #FDBA74 #F97316 #FDBA74;
  box-shadow: var(--parshawa-tile);
  transition: transform 0.12s ease;
}
.food-tile:active {
  transform: translateY(2px) scale(0.97);
}
.food-photo-frame {
  position: relative;
  z-index: 10;
  background-color: #FFF7ED;
}
.food-photo-frame img {
  display: block;
}

.truck-shell {
  border-style: solid;
  border-width: 3px;
  border-color: #FEF08A #FACC15 #EA580C #FACC15;
  background:
    radial-gradient(ellipse 68% 58% at 50% 42%, rgba(254, 243, 199, 0.90) 0%, rgba(219, 234, 254, 0.35) 55%, rgba(191, 219, 254, 0) 100%),
    linear-gradient(180deg, #93C5FD 0%, #DBEAFE 38%, #EFF6FF 68%, #FFEDD5 100%);
  box-shadow: var(--parshawa-4d);
}

.app-icon-tile {
  position: relative;
  overflow: hidden;
  background: #FFFFFF;
  border-style: solid;
  border-width: 1.5px;
  border-color: #DBEAFE #BFDBFE #FDBA74 #BFDBFE;
  box-shadow: var(--parshawa-tile);
  transition: transform 0.12s ease;
}
.app-icon-tile:active {
  transform: translateY(2px) scale(0.97);
}
@media (hover: hover) {
  .food-tile:hover,
  .app-icon-tile:hover {
    transform: translateY(-2px);
  }
}

.app-icon-orb {
  position: relative;
  overflow: hidden;
  border: 1.5px solid rgba(255, 255, 255, 0.85);
  box-shadow:
    0 3px 0 rgba(23, 37, 84, 0.20),
    0 7px 14px -6px rgba(23, 37, 84, 0.40);
}
.app-icon-orb::before {
  content: "";
  position: absolute;
  inset: 0 0 50% 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}

.combo-card-enter {
  animation: cardPop 0.18s ease-out both;
}
@keyframes cardPop {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

.app-modal-panel {
  animation: modalUp 0.18s ease-out both;
}
@keyframes modalUp {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes pulseGlow {
  0%, 100% { transform: scale(1); filter: brightness(1); }
  50% { transform: scale(1.02); filter: brightness(1.12); }
}
.animate-pulse-glow {
  animation: pulseGlow 1.9s ease-in-out infinite;
}
`;

// ============================================================================
// STATIC DATA
// ============================================================================

const FOOD_ITEMS: FoodItem[] = [
  {
    label: "ਬਰਗਰ",
    orderName: "ਗਰਮ-ਗਰਮ ਬਰਗਰ",
    imgUrl:
      "https://images.pexels.com/photos/20722055/pexels-photo-20722055.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Burger",
  },
  {
    label: "ਨੂਡਲਜ਼",
    orderName: "ਗਰਮ-ਗਰਮ ਨੂਡਲਜ਼",
    imgUrl:
      "https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Noodles",
  },
  {
    label: "ਨਾਨ",
    orderName: "ਗਰਮ-ਗਰਮ ਬਟਰ ਨਾਨ",
    imgUrl:
      "https://images.pexels.com/photos/20446413/pexels-photo-20446413.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Naan",
  },
  {
    label: "ਛੋਲੇ-ਭਟੂਰੇ",
    orderName: "ਗਰਮ-ਗਰਮ ਛੋਲੇ-ਭਟੂਰੇ",
    imgUrl:
      "https://images.pexels.com/photos/11818239/pexels-photo-11818239.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Chole+Bhature",
  },
  {
    label: "ਖੋਏ ਦੀ ਪਿੰਨੀ",
    orderName: "ਦੇਸੀ ਘਿਓ ਦੀ ਖੋਏ ਦੀ ਪਿੰਨੀ",
    imgUrl:
      "https://images.pexels.com/photos/7986604/pexels-photo-7986604.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Pinni",
  },
  {
    label: "ਗਜਰੇਲਾ",
    orderName: "ਗਰਮ-ਗਰਮ ਗਜਰੇਲਾ",
    imgUrl:
      "https://images.pexels.com/photos/20446409/pexels-photo-20446409.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Gajrella",
  },
  {
    label: "ਗੁਲਾਬ ਜਾਮੁਨ",
    orderName: "ਗਰਮ ਗੁਲਾਬ ਜਾਮੁਨ",
    imgUrl:
      "https://images.pexels.com/photos/7406888/pexels-photo-7406888.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Gulab+Jamun",
  },
  {
    label: "ਚਾਕਲੇਟ",
    orderName: "ਚਾਕਲੇਟ",
    imgUrl:
      "https://images.pexels.com/photos/4110100/pexels-photo-4110100.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Chocolate",
  },
];

const QUICK_STAPLES = [
  { title: "ਆਟਾ (ਚੱਕੀ / ਬ੍ਰੈਂਡ)", qty: "10 ਕਿਲੋ", sampleRate: 380 },
  { title: "ਬਾਸਮਤੀ ਚੌਲ", qty: "5 ਕਿਲੋ", sampleRate: 450 },
  { title: "ਖੰਡ", qty: "5 ਕਿਲੋ", sampleRate: 215 },
  { title: "ਸਰ੍ਹੋਂ ਦਾ ਤੇਲ", qty: "2 ਲੀਟਰ", sampleRate: 320 },
  { title: "ਰਿਫ਼ਾਇੰਡ ਤੇਲ", qty: "2 ਲੀਟਰ", sampleRate: 260 },
  { title: "ਦੇਸੀ ਘਿਓ", qty: "1 ਕਿਲੋ", sampleRate: 580 },
  { title: "ਮੂੰਗੀ / ਮਸਰ ਦਾਲ", qty: "2 ਕਿਲੋ", sampleRate: 220 },
  { title: "ਚਾਹ ਪੱਤੀ", qty: "500 ਗ੍ਰਾਮ", sampleRate: 210 },
  { title: "ਲੂਣ (ਟੋਟਾ/ਆਇਓਡੀਨ)", qty: "2 ਪੈਕ", sampleRate: 56 },
  { title: "ਕੱਪੜੇ ਧੋਣ ਵਾਲਾ ਸਰਫ਼", qty: "2 ਕਿਲੋ", sampleRate: 240 },
  { title: "ਨਹਾਉਣ ਵਾਲੇ ਸਾਬਣ", qty: "4 ਨਗ", sampleRate: 140 },
  { title: "ਮਸਾਲਾ ਪੈਕ (ਹਲਦੀ/ਮਿਰਚ/ਜੀਰਾ)", qty: "1 ਸੈੱਟ", sampleRate: 195 },
];

const INITIAL_BUDGET_CHIPS: BudgetChip[] = [
  {
    id: "kirana",
    label: "ਕਿਰਾਨਾ",
    active: true,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
      />
    ),
  },
  {
    id: "clothes",
    label: "ਕੱਪੜੇ",
    active: false,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 4l4 3-2 4-2-1v10H8V10l-2 1-2-4 4-3 4 2 4-2z"
      />
    ),
  },
  {
    id: "shoes",
    label: "ਜੁੱਤੇ",
    active: false,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 16c2-3 5-5 7-8l3 4c3 1 6 1 8 3 1 1 0 3-2 3H5c-2 0-3-1-2-2z"
      />
    ),
  },
  {
    id: "manihari",
    label: "ਮਨਿਹਾਰੀ",
    active: false,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8L12 3z"
      />
    ),
  },
  {
    id: "kites",
    label: "ਪਤੰਗ",
    active: false,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 2l8 8-8 12-8-12 8-8zm0 0v20M4 10h16"
      />
    ),
  },
  {
    id: "combos",
    label: "ਕੋਂਬੋ",
    active: true,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    ),
  },
];

const SERVICE_BADGES_LIST = [
  { label: "ਪਰੌਂਠੇ", item: "ਗਰਮ ਪਰੌਂਠੇ" },
  { label: "ਸਾਗ", item: "ਸਰ੍ਹੋਂ ਦਾ ਸਾਗ" },
  { label: "ਦੇਸੀ ਘਿਓ", item: "ਦੇਸੀ ਘਿਓ" },
  { label: "ਗਰਮ ਗੁਲਾਬ ਜਾਮੁਨ", item: "ਗਰਮ ਗੁਲਾਬ ਜਾਮੁਨ" },
  { label: "ਬਰਗਰ", item: "ਬਰਗਰ" },
  { label: "ਪਿੰਨੀ", item: "ਖੋਏ ਦੀ ਪਿੰਨੀ" },
  { label: "ਖੋਇਆ", item: "ਤਾਜ਼ਾ ਖੋਇਆ" },
  { label: "ਪਨੀਰ", item: "ਤਾਜ਼ਾ ਪਨੀਰ" },
  { label: "ਜੂਸ", item: "ਤਾਜ਼ਾ ਜੂਸ" },
  { label: "ਨਿਗ੍ਹਾ ਦੀ ਐਨਕ", item: "ਨਿਗ੍ਹਾ ਦੀ ਐਨਕ / ਫ਼੍ਰੇਮ" },
  { label: "ਹੇਅਰ ਕਲਰਜ਼", item: "ਹੇਅਰ ਕਲਰਜ਼" },
  { label: "ਪਰਫ਼ਿਊਮ", item: "ਪਰਫ਼ਿਊਮ" },
  { label: "ਮੋਬਾਈਲ ਅਸੈੱਸਰੀਜ਼", item: "ਮੋਬਾਈਲ ਅਸੈੱਸਰੀਜ਼" },
  { label: "ਹੈਲਥ ਇਕੁਇਪਮੈਂਟ", item: "ਹੈਲਥ ਇਕੁਇਪਮੈਂਟ" },
  { label: "ਬ੍ਰੇਕਫਾਸਟ / ਲੰਚ / ਡਿਨਰ", item: "ਬ੍ਰੇਕਫਾਸਟ / ਲੰਚ / ਡਿਨਰ" },
];

const COMBO_CATEGORIES = [
  "ਸਭ",
  "ਕਿਰਾਨਾ ਤੇ ਰੋਜ਼ਾਨਾ ਸਮਾਨ",
  "ਮਨਿਹਾਰੀ ਤੇ ਕਾਸਮੈਟਿਕਸ",
  "ਫ਼ੈਸ਼ਨ ਤੇ ਕੱਪੜੇ",
  "ਜੁੱਤੇ ਤੇ ਫ਼ੁਟਵੀਅਰ",
  "ਪਤੰਗ ਤੇ ਸੀਜ਼ਨਲ",
  "ਮੈਗਾ ਕੋਂਬੋ",
];

const COMBOS: ComboItem[] = [
  {
    title: "ਘਰ ਦਾ ਮਹੀਨਾਵਾਰ ਕਿਰਾਨਾ ਕੋਂਬੋ",
    category: "ਕਿਰਾਨਾ ਤੇ ਰੋਜ਼ਾਨਾ ਸਮਾਨ",
    items: "ਆਟਾ, ਸਰ੍ਹੋਂ ਦਾ ਤੇਲ, ਮਸਾਲੇ, ਦਾਲ ਤੇ ਸਨੈਕਸ",
    mrp: "₹1,999",
    price: "₹1,199",
    badge: "40% ਤੱਕ ਛੋਟ",
    bg: "from-amber-100 via-yellow-50 to-orange-100",
    svg: (
      <svg viewBox="0 0 240 130" className="w-full h-36">
        <rect x="34" y="28" width="60" height="82" rx="14" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="44" y="48" width="40" height="32" rx="6" fill="#FEF3C7" />
        <text x="64" y="69" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="800">ਆਟਾ</text>
        <rect x="104" y="22" width="40" height="88" rx="12" fill="#FACC15" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="114" y="10" width="20" height="14" rx="4" fill="#DC2626" />
        <circle cx="124" cy="68" r="12" fill="#FFFBEB" />
        <rect x="154" y="44" width="52" height="66" rx="10" fill="#EF4444" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="162" y="62" width="36" height="18" rx="4" fill="#FACC15" />
      </svg>
    ),
  },
  {
    title: "ਮਨਿਹਾਰੀ ਤੇ ਸ਼ਿੰਗਾਰ ਗਿਫ਼ਟ ਪੈਕ",
    category: "ਮਨਿਹਾਰੀ ਤੇ ਕਾਸਮੈਟਿਕਸ",
    items: "ਲਿਪਸਟਿਕ, ਕੰਪੈਕਟ, ਚੂੜੀਆਂ ਤੇ ਡੇਲੀ ਕੇਅਰ",
    mrp: "₹999",
    price: "₹549",
    badge: "45% ਤੱਕ ਛੋਟ",
    bg: "from-pink-100 via-rose-50 to-purple-100",
    svg: (
      <svg viewBox="0 0 240 130" className="w-full h-36">
        <rect x="50" y="54" width="28" height="58" rx="6" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2.5" />
        <path d="M54 54L74 30V54H54Z" fill="#E11D48" />
        <circle cx="122" cy="74" r="34" fill="#EC4899" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="122" cy="74" r="24" fill="#FBCFE8" />
        <circle cx="176" cy="54" r="20" fill="none" stroke="#FACC15" strokeWidth="7" />
        <circle cx="182" cy="84" r="20" fill="none" stroke="#9333EA" strokeWidth="7" />
      </svg>
    ),
  },
  {
    title: "ਟ੍ਰੈਂਡੀ ਫ਼ੈਸ਼ਨ ਤੇ ਪਰਫ਼ਿਊਮ ਕੋਂਬੋ",
    category: "ਫ਼ੈਸ਼ਨ ਤੇ ਕੱਪੜੇ",
    items: "ਸਟਾਈਲਿਸ਼ ਟੀ-ਸ਼ਰਟ/ਸ਼ਰਟ + ਲੌਂਗ-ਲਾਸਟਿੰਗ ਪਰਫ਼ਿਊਮ",
    mrp: "₹1,799",
    price: "₹999",
    badge: "44% ਤੱਕ ਛੋਟ",
    bg: "from-indigo-100 via-blue-50 to-purple-100",
    svg: (
      <svg viewBox="0 0 240 130" className="w-full h-36">
        <path d="M62 28L40 46L54 66L66 58V108H126V58L138 66L152 46L130 28H110C106 38 86 38 82 28H62Z" fill="#1E40AF" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
        <path d="M164 44H198V104C198 110 194 112 188 112H174C168 112 164 110 164 104V44Z" fill="#A855F7" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="172" y="26" width="18" height="18" rx="4" fill="#FACC15" />
        <rect x="170" y="64" width="22" height="24" rx="4" fill="#FFFFFF" opacity="0.9" />
      </svg>
    ),
  },
  {
    title: "ਸਟਾਈਲਿਸ਼ ਸਨੀਕਰ + ਚਸ਼ਮੇ ਸੈੱਟ",
    category: "ਜੁੱਤੇ ਤੇ ਫ਼ੁਟਵੀਅਰ",
    items: "ਕੰਫ਼ਰਟੇਬਲ ਸਪੋਰਟਸ ਸਨੀਕਰ + UV ਧੁੱਪ ਵਾਲੇ ਚਸ਼ਮੇ",
    mrp: "₹1,899",
    price: "₹949",
    badge: "50% ਤੱਕ ਛੋਟ",
    bg: "from-orange-100 via-amber-50 to-blue-100",
    svg: (
      <svg viewBox="0 0 240 130" className="w-full h-36">
        <g transform="translate(26, 36)">
          <path d="M8 52C20 38 44 26 60 12L80 30C96 38 116 42 130 48C140 52 140 66 126 68H14C4 68 4 58 8 52Z" fill="#F97316" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="8" y="58" width="128" height="14" rx="7" fill="#FFFFFF" />
        </g>
        <g transform="translate(130, 18)">
          <rect x="0" y="0" width="32" height="22" rx="8" fill="#0F172A" stroke="#FACC15" strokeWidth="3" />
          <rect x="42" y="0" width="32" height="22" rx="8" fill="#0F172A" stroke="#FACC15" strokeWidth="3" />
          <path d="M32 9H42" stroke="#FACC15" strokeWidth="3" />
        </g>
      </svg>
    ),
  },
  {
    title: "ਪਤੰਗਾਂ ਤੇ ਫਿਰਕੀ ਤਿਉਹਾਰ ਪੈਕ",
    category: "ਪਤੰਗ ਤੇ ਸੀਜ਼ਨਲ",
    items: "20 ਰੰਗ-ਬਿਰੰਗੀਆਂ ਪਤੰਗਾਂ + ਮਜ਼ਬੂਤ ਫਿਰਕੀ ਡੋਰ",
    mrp: "₹799",
    price: "₹449",
    badge: "44% ਤੱਕ ਛੋਟ",
    bg: "from-yellow-100 via-orange-50 to-green-100",
    svg: (
      <svg viewBox="0 0 240 130" className="w-full h-36">
        <polygon points="88,12 136,56 88,100 40,56" fill="#F97316" stroke="#FFFFFF" strokeWidth="3" />
        <polygon points="88,12 136,56 88,56" fill="#FACC15" />
        <polygon points="40,56 88,100 88,56" fill="#2563EB" />
        <polygon points="88,100 74,118 102,118" fill="#EC4899" />
        <g transform="translate(158, 32)">
          <rect x="6" y="8" width="28" height="62" rx="6" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
          <rect x="0" y="6" width="40" height="8" rx="3" fill="#78350F" />
          <rect x="0" y="64" width="40" height="8" rx="3" fill="#78350F" />
          <line x1="8" y1="24" x2="32" y2="24" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="8" y1="36" x2="32" y2="36" stroke="#EF4444" strokeWidth="3" />
          <line x1="8" y1="48" x2="32" y2="48" stroke="#FFFFFF" strokeWidth="3" />
        </g>
      </svg>
    ),
  },
  {
    title: "ਚਮਕੌਰ ਸਾਹਿਬ ਫ਼ੈਮਿਲੀ ਮੈਗਾ ਕੋਂਬੋ",
    category: "ਮੈਗਾ ਕੋਂਬੋ",
    items: "ਕਿਰਾਨਾ + ਮਨਿਹਾਰੀ + ਫ਼ੈਸ਼ਨ + ਜੁੱਤੇ (ਆਲ-ਇਨ-ਵਨ ਪੈਕ)",
    mrp: "₹3,999",
    price: "₹1,999",
    badge: "50% ਤੱਕ ਛੋਟ",
    bg: "from-blue-100 via-indigo-50 to-orange-100",
    svg: (
      <svg viewBox="0 0 240 130" className="w-full h-36">
        <rect x="34" y="42" width="172" height="72" rx="18" fill="#1E40AF" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="34" y="42" width="172" height="24" rx="10" fill="#2563EB" />
        <rect x="112" y="42" width="16" height="72" fill="#FACC15" />
        <circle cx="120" cy="40" r="14" fill="#F97316" stroke="#FFFFFF" strokeWidth="2.5" />
        <path d="M123 26L113 41H120L117 54L128 38H121L123 26Z" fill="#FACC15" />
        <text x="74" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">ਕਿਰਾਨਾ</text>
        <text x="166" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">ਫ਼ੈਸ਼ਨ</text>
      </svg>
    ),
  },
];

// All 12 Interactive App-Launcher Categories & Items
const APP_CATEGORIES: Record<AppCategoryKey, AppCategoryData> = {
  daily: {
    title: "ਰੋਜ਼ਾਨਾ ਸਮਾਨ (Daily Use • 12 ਚੀਜ਼ਾਂ)",
    subtitle: "ਬੈਲਟ, ਡਰੈੱਸ, ਜੁੱਤੇ ਤੇ ਹਰ ਰੋਜ਼ ਦੀਆਂ ਜ਼ਰੂਰੀ ਚੀਜ਼ਾਂ — ਟੈਪ ਕਰਕੇ WhatsApp 'ਤੇ ਮੰਗਵਾਓ!",
    headerGradient: "linear-gradient(90deg, #1E40AF, #3B82F6)",
    notice: "",
    items: [
      { emoji: "🎗️", name: "ਬੈਲਟ (Leather / Casual)", tag: "ਮੇਲ ਤੇ ਫ਼ੀਮੇਲ", waMsg: "ਬੈਲਟ (Leather / Casual)" },
      { emoji: "👕", name: "ਡਰੈੱਸ, ਟੀ-ਸ਼ਰਟ ਤੇ ਕੱਪੜੇ", tag: "ਰੋਜ਼ਾਨਾ ਤੇ ਫ਼ੈਸ਼ਨ", waMsg: "ਡਰੈੱਸ, ਟੀ-ਸ਼ਰਟ ਜਾਂ ਕੱਪੜੇ" },
      { emoji: "👟", name: "ਜੁੱਤੇ, ਸਨੀਕਰ ਤੇ ਚੱਪਲਾਂ", tag: "ਸਾਰੇ ਸਾਈਜ਼", waMsg: "ਜੁੱਤੇ, ਸਨੀਕਰ ਜਾਂ ਚੱਪਲਾਂ" },
      { emoji: "🕶️", name: "ਧੁੱਪ ਤੇ ਨਿਗ੍ਹਾ ਦੇ ਚਸ਼ਮੇ", tag: "UV ਤੇ ਫ਼੍ਰੇਮ", waMsg: "ਧੁੱਪ ਵਾਲੇ ਜਾਂ ਨਿਗ੍ਹਾ ਦੇ ਚਸ਼ਮੇ" },
      { emoji: "🧴", name: "ਪਰਫ਼ਿਊਮ ਤੇ ਡੀਓ", tag: "ਲੌਂਗ-ਲਾਸਟਿੰਗ", waMsg: "ਪਰਫ਼ਿਊਮ ਜਾਂ ਡੀਓ" },
      { emoji: "📱", name: "ਮੋਬਾਈਲ ਚਾਰਜਰ ਤੇ ਕਵਰ", tag: "ਅਸੈੱਸਰੀਜ਼", waMsg: "ਮੋਬਾਈਲ ਚਾਰਜਰ, ਕੇਬਲ ਜਾਂ ਕਵਰ" },
      { emoji: "👜", name: "ਪਰਸ, ਵਾਲਿਟ ਤੇ ਬੈਗ", tag: "ਸਕੂਲ ਤੇ ਆਫ਼ਿਸ", waMsg: "ਪਰਸ, ਵਾਲਿਟ ਜਾਂ ਬੈਗ" },
      { emoji: "⌚", name: "ਘੜੀ ਤੇ ਗਿਫ਼ਟ ਆਈਟਮ", tag: "ਟ੍ਰੈਂਡੀ ਡਿਜ਼ਾਈਨ", waMsg: "ਘੜੀ ਜਾਂ ਗਿਫ਼ਟ ਆਈਟਮ" },
      { emoji: "✏️", name: "ਕਿਡਜ਼ ਸਟੇਸ਼ਨਰੀ ਕੋਂਬੋ", tag: "ਯੂਨੀਕੌਰਨ / ਪੈਨ", waMsg: "ਕਿਡਜ਼ ਸਟੇਸ਼ਨਰੀ ਕੋਂਬੋ" },
      { emoji: "🍱", name: "ਕਿਚਨ ਡੱਬੇ ਤੇ ਟਿਫ਼ਿਨ", tag: "ਪਾਣੀ ਬੋਤਲ ਸਣੇ", waMsg: "ਕਿਚਨ ਡੱਬੇ, ਟਿਫ਼ਿਨ ਜਾਂ ਬੋਤਲ" },
      { emoji: "🧼", name: "ਸਾਬਣ, ਸਰਫ਼ ਤੇ ਸਫ਼ਾਈ", tag: "ਘਰੇਲੂ ਵਰਤੋਂ", waMsg: "ਸਾਬਣ, ਸਰਫ਼ ਤੇ ਘਰੇਲੂ ਸਫ਼ਾਈ ਸਮਾਨ" },
      { emoji: "🛏️", name: "ਤੌਲੀਆ, ਰੁਮਾਲ ਤੇ ਬੈੱਡਸ਼ੀਟ", tag: "ਕਾਟਨ ਸਟਾਕ", waMsg: "ਤੌਲੀਆ, ਰੁਮਾਲ ਜਾਂ ਬੈੱਡਸ਼ੀਟ" },
    ],
    footerWaLabel: "ਕੋਈ ਹੋਰ ਰੋਜ਼ਾਨਾ ਸਮਾਨ ਲਿਖ ਕੇ ਮੰਗਵਾਓ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ ਰੋਜ਼ਾਨਾ ਵਰਤੋਂ ਦਾ ਸਮਾਨ (ਬੈਲਟ/ਡਰੈੱਸ/ਜੁੱਤੇ ਆਦਿ) ਮੰਗਵਾਉਣਾ ਹੈ।",
  },
  fastfood: {
    title: "ਫ਼ਾਸਟ ਫ਼ੂਡ ਤੇ ਮਠਿਆਈਆਂ (12 ਚੀਜ਼ਾਂ)",
    subtitle: "20 ਮਿੰਟਾਂ ਵਿੱਚ ਗਰਮ-ਗਰਮ ਡਿਲੀਵਰੀ • ਚਮਕੌਰ ਸਾਹਿਬ ਪਾਰਟਨਰ ਰਸੋਈ ਤੋਂ",
    headerGradient: "linear-gradient(90deg, #EA580C, #F97316)",
    notice: "*ਖਾਣੇ ਦੀ ਡਿਲੀਵਰੀ ਚਮਕੌਰ ਸਾਹਿਬ ਦੇ ਲੋਕਲ ਪਾਰਟਨਰ ਹੋਟਲ / ਹਲਵਾਈ ਦੇ ਸਮੇਂ ਤੇ ਰੇਟ ਮੁਤਾਬਕ।",
    items: [
      { img: "https://images.pexels.com/photos/20722055/pexels-photo-20722055.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Burger", name: "ਗਰਮ-ਗਰਮ ਬਰਗਰ", tag: "20 ਮਿੰਟ", waMsg: "20 ਮਿੰਟ ਡਿਲੀਵਰੀ ਵਿੱਚ ਗਰਮ-ਗਰਮ ਬਰਗਰ" },
      { img: "https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Noodles", name: "ਗਰਮ-ਗਰਮ ਨੂਡਲਜ਼", tag: "20 ਮਿੰਟ", waMsg: "20 ਮਿੰਟ ਡਿਲੀਵਰੀ ਵਿੱਚ ਗਰਮ-ਗਰਮ ਨੂਡਲਜ਼" },
      { img: "https://images.pexels.com/photos/20446413/pexels-photo-20446413.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Naan", name: "ਬਟਰ ਨਾਨ", tag: "ਤਾਜ਼ਾ", waMsg: "ਗਰਮ-ਗਰਮ ਬਟਰ ਨਾਨ" },
      { img: "https://images.pexels.com/photos/11818239/pexels-photo-11818239.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Chole+Bhature", name: "ਛੋਲੇ-ਭਟੂਰੇ", tag: "ਸੁਪਰਫ਼ਾਸਟ", waMsg: "ਗਰਮ-ਗਰਮ ਛੋਲੇ-ਭਟੂਰੇ" },
      { img: "https://images.pexels.com/photos/7986604/pexels-photo-7986604.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Pinni", name: "ਖੋਏ ਦੀ ਪਿੰਨੀ", tag: "ਦੇਸੀ ਘਿਓ", waMsg: "ਦੇਸੀ ਘਿਓ ਦੀ ਖੋਏ ਦੀ ਪਿੰਨੀ" },
      { img: "https://images.pexels.com/photos/20446409/pexels-photo-20446409.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Gajrella", name: "ਗਰਮ ਗਜਰੇਲਾ", tag: "ਸਰਦੀਆਂ ਖ਼ਾਸ", waMsg: "ਗਰਮ-ਗਰਮ ਗਜਰੇਲਾ" },
      { img: "https://images.pexels.com/photos/7406888/pexels-photo-7406888.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Gulab+Jamun", name: "ਗਰਮ ਗੁਲਾਬ ਜਾਮੁਨ", tag: "ਮਿੱਠਾ", waMsg: "ਗਰਮ ਗੁਲਾਬ ਜਾਮੁਨ" },
      { img: "https://images.pexels.com/photos/4110100/pexels-photo-4110100.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Chocolate", name: "ਚਾਕਲੇਟ", tag: "ਗਿਫ਼ਟ/ਬੱਚੇ", waMsg: "ਚਾਕਲੇਟ" },
      { emoji: "🫓", name: "ਗਰਮ ਪਰੌਂਠੇ", tag: "ਆਲੂ/ਗੋਭੀ/ਪਨੀਰ", waMsg: "ਗਰਮ ਪਰੌਂਠੇ" },
      { emoji: "🥘", name: "ਸਰ੍ਹੋਂ ਦਾ ਸਾਗ", tag: "ਮੱਕੀ ਰੋਟੀ ਨਾਲ", waMsg: "ਸਰ੍ਹੋਂ ਦਾ ਸਾਗ ਤੇ ਮੱਕੀ ਦੀ ਰੋਟੀ" },
      { emoji: "🧃", name: "ਤਾਜ਼ਾ ਜੂਸ / ਸ਼ੇਕ", tag: "ਠੰਡਾ ਤੇ ਤਾਜ਼ਾ", waMsg: "ਤਾਜ਼ਾ ਫ਼ਰੂਟ ਜੂਸ ਜਾਂ ਸ਼ੇਕ" },
      { emoji: "🍽️", name: "ਬ੍ਰੇਕਫਾਸਟ/ਲੰਚ/ਡਿਨਰ", tag: "ਪੂਰੀ ਥਾਲੀ", waMsg: "ਬ੍ਰੇਕਫਾਸਟ, ਲੰਚ ਜਾਂ ਡਿਨਰ ਥਾਲੀ" },
    ],
    footerWaLabel: "ਪੂਰਾ ਖਾਣਾ ਆਰਡਰ WhatsApp 'ਤੇ ਕਰੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ 20 ਮਿੰਟ ਡਿਲੀਵਰੀ ਵਿੱਚ ਗਰਮ-ਗਰਮ ਖਾਣਾ ਆਰਡਰ ਕਰਨਾ ਹੈ।",
  },
  kirana: {
    title: "ਕਿਰਾਨਾ ਤੇ ਮਹੀਨਾਵਾਰ ਰਾਸ਼ਨ",
    subtitle: "ਥੋਕ ਰੇਟ 'ਤੇ ਘਰ ਦਾ ਪੂਰਾ ਰਾਸ਼ਨ — ਆਪਣੀ ਲਿਸਟ ਭੇਜੋ ਜਾਂ ਸਿੱਧਾ ਚੁਣੋ!",
    headerGradient: "linear-gradient(90deg, #0F766E, #16A34A)",
    notice: '💡 ਪੂਰੀ ਲਿਸਟ ਲਈ ਥੱਲੇ ਦਿੱਤਾ "ਮਹੀਨੇ ਦੀ ਕਿਰਾਨਾ ਪਰਚੀ ਭਰੋ" ਬਟਨ ਦਬਾਓ — ਦੁਕਾਨਦਾਰ ਰੇਟ ਲਾ ਕੇ ਵਾਪਸ ਭੇਜੇਗਾ!',
    items: [
      { emoji: "🌾", name: "ਆਟਾ (ਚੱਕੀ/ਬ੍ਰੈਂਡ)", tag: "10 ਕਿਲੋ / 5 ਕਿਲੋ", waMsg: "ਆਟਾ (ਕਿਰਾਨਾ)" },
      { emoji: "🍚", name: "ਬਾਸਮਤੀ ਚੌਲ", tag: "5 ਕਿਲੋ", waMsg: "ਬਾਸਮਤੀ ਚੌਲ" },
      { emoji: "🍯", name: "ਖੰਡ ਤੇ ਗੁੜ", tag: "ਰੋਜ਼ਾਨਾ ਪੈਕ", waMsg: "ਖੰਡ ਜਾਂ ਦੇਸੀ ਗੁੜ" },
      { emoji: "🛢️", name: "ਸਰ੍ਹੋਂ ਤੇ ਰਿਫ਼ਾਇੰਡ ਤੇਲ", tag: "1L / 2L / 5L", waMsg: "ਸਰ੍ਹੋਂ ਦਾ ਤੇਲ ਜਾਂ ਰਿਫ਼ਾਇੰਡ ਤੇਲ" },
      { emoji: "🧈", name: "ਦੇਸੀ ਘਿਓ ਤੇ ਪਨੀਰ", tag: "ਸ਼ੁੱਧ ਡੇਅਰੀ", waMsg: "ਦੇਸੀ ਘਿਓ ਜਾਂ ਤਾਜ਼ਾ ਪਨੀਰ" },
      { emoji: "🫘", name: "ਦਾਲਾਂ (ਮੂੰਗੀ/ਮਸਰ/ਛੋਲੇ)", tag: "ਵਧੀਆ ਕੁਆਲਿਟੀ", waMsg: "ਮੂੰਗੀ, ਮਸਰ ਜਾਂ ਛੋਲੇ ਦੀ ਦਾਲ" },
      { emoji: "🍵", name: "ਚਾਹ ਪੱਤੀ", tag: "250g / 500g", waMsg: "ਚਾਹ ਪੱਤੀ" },
      { emoji: "🧂", name: "ਲੂਣ ਤੇ ਮਸਾਲਾ ਸੈੱਟ", tag: "ਹਲਦੀ/ਮਿਰਚ/ਜੀਰਾ", waMsg: "ਲੂਣ ਤੇ ਮਸਾਲਾ ਸੈੱਟ" },
      { emoji: "🧺", name: "ਸਰਫ਼ ਤੇ ਡਿਸ਼ਵਾਸ਼", tag: "ਘਰੇਲੂ ਪੈਕ", waMsg: "ਕੱਪੜੇ ਧੋਣ ਵਾਲਾ ਸਰਫ਼ ਤੇ ਡਿਸ਼ਵਾਸ਼" },
      { emoji: "🧴", name: "ਨਹਾਉਣ ਵਾਲੇ ਸਾਬਣ", tag: "ਫ਼ੈਮਿਲੀ ਪੈਕ", waMsg: "ਨਹਾਉਣ ਵਾਲੇ ਸਾਬਣ ਪੈਕ" },
    ],
    footerJumpLabel: "📝 ਮਹੀਨੇ ਦੀ ਪੂਰੀ ਕਿਰਾਨਾ ਪਰਚੀ ਭਰੋ →",
    footerJumpHref: "#monthly-kirana",
    footerWaLabel: "ਕਿਰਾਨਾ WhatsApp →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ ਕਿਰਾਨਾ ਸਮਾਨ / ਰਾਸ਼ਨ ਦਾ ਆਰਡਰ ਲਿਖਵਾਉਣਾ ਹੈ।",
  },
  cosmetic: {
    title: "ਕਾਸਮੈਟਿਕਸ ਤੇ ਮਨਿਹਾਰੀ",
    subtitle: "ਕੁੜੀਆਂ, ਔਰਤਾਂ ਤੇ ਬੱਚਿਆਂ ਲਈ ਟ੍ਰੈਂਡੀ ਸ਼ਿੰਗਾਰ ਤੇ ਬਿਊਟੀ ਕੋਂਬੋ",
    headerGradient: "linear-gradient(90deg, #DB2777, #9333EA)",
    notice: "",
    items: [
      { emoji: "🦋", name: "ਕੋਰੀਅਨ ਹੇਅਰ ਕਲਿੱਪਸ", tag: "ਕਲੌ ਕਲਿੱਪ/ਸਕ੍ਰੰਚੀ", waMsg: "ਕੋਰੀਅਨ ਹੇਅਰ ਕਲਿੱਪਸ ਤੇ ਸਕ੍ਰੰਚੀ ਕੋਂਬੋ" },
      { emoji: "💎", name: "ਝੁਮਕੇ ਤੇ ਚੂੜੀਆਂ", tag: "ਸੂਟ ਮੈਚਿੰਗ", waMsg: "ਝੁਮਕੇ ਤੇ ਚੂੜੀਆਂ ਦਾ ਕੋਂਬੋ" },
      { emoji: "🎁", name: "ਮਿੰਨੀ ਬਿਊਟੀ ਗਿਫ਼ਟ ਬਾਕਸ", tag: "ਟ੍ਰੈਂਡੀ ਪੈਕ", waMsg: "ਮਿੰਨੀ ਬਿਊਟੀ ਗਿਫ਼ਟ ਬਾਕਸ" },
      { emoji: "💄", name: "ਲਿਪਸਟਿਕ ਤੇ ਲਿਪ ਟਿੰਟ", tag: "ਮੈਟ / ਗਲੌਸੀ", waMsg: "ਲਿਪਸਟਿਕ ਜਾਂ ਲਿਪ ਟਿੰਟ" },
      { emoji: "🪞", name: "ਕੰਪੈਕਟ ਤੇ ਫ਼ਾਊਂਡੇਸ਼ਨ", tag: "ਡੇਲੀ ਗਲੋ", waMsg: "ਕੰਪੈਕਟ ਪਾਊਡਰ ਜਾਂ ਫ਼ਾਊਂਡੇਸ਼ਨ" },
      { emoji: "💅", name: "ਨੇਲ ਪੇਂਟ ਸੈੱਟ", tag: "ਰੰਗ-ਬਿਰੰਗੇ", waMsg: "ਨੇਲ ਪੇਂਟ ਸੈੱਟ" },
      { emoji: "💇‍♀️", name: "ਹੇਅਰ ਕਲਰਜ਼ ਤੇ ਤੇਲ", tag: "ਸਭ ਬ੍ਰੈਂਡ", waMsg: "ਹੇਅਰ ਕਲਰਜ਼ ਜਾਂ ਹੇਅਰ ਆਇਲ" },
      { emoji: "🌸", name: "ਫ਼ੇਸ ਵਾਸ਼ ਤੇ ਕਰੀਮ", tag: "ਸਕਿਨ ਕੇਅਰ", waMsg: "ਫ਼ੇਸ ਵਾਸ਼ ਜਾਂ ਡੇਲੀ ਕਰੀਮ" },
      { emoji: "✨", name: "ਬਿੰਦੀ ਤੇ ਮਨਿਹਾਰੀ ਪੈਕ", tag: "ਪੂਰਾ ਸੈੱਟ", waMsg: "ਬਿੰਦੀ ਤੇ ਮਨਿਹਾਰੀ ਸੈੱਟ" },
      { emoji: "🎀", name: "ਪਰਫ਼ਿਊਮ ਤੇ ਰੋਲ-ਆਨ", tag: "ਪਾਕੇਟ ਪੈਕ", waMsg: "ਲੇਡੀਜ਼ ਪਰਫ਼ਿਊਮ ਜਾਂ ਰੋਲ-ਆਨ" },
    ],
    footerWaLabel: "ਬਿਊਟੀ / ਮਨਿਹਾਰੀ ਕੋਂਬੋ WhatsApp 'ਤੇ ਪੁੱਛੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ ਕਾਸਮੈਟਿਕਸ / ਹੇਅਰ ਕਲਿੱਪ / ਝੁਮਕੇ ਕੋਂਬੋ ਦੇਖਣੇ ਹਨ।",
  },
  property: {
    title: "ਪ੍ਰਾਪਰਟੀ ਨੋਟਿਸ ਬੋਰਡ",
    subtitle: "ਖਰੀਦੋ • ਵੇਚੋ • ਕਿਰਾਏ 'ਤੇ (ਚਮਕੌਰ ਸਾਹਿਬ ਤੇ ਪਿੰਡ)",
    headerGradient: "linear-gradient(90deg, #B45309, #F59E0B)",
    notice: "⚠️ ਸੂਚਨਾ: COMBO APP ਸਿਰਫ਼ ਨੋਟਿਸ ਬੋਰਡ ਹੈ, ਕੋਈ ਬ੍ਰੋਕਰ/ਡੀਲਰ ਨਹੀਂ। ਅਸੀਂ ਕੋਈ ਬਿਆਨਾ ਜਾਂ ਕਮਿਸ਼ਨ ਨਹੀਂ ਲੈਂਦੇ। ਸੌਦੇ ਤੋਂ ਪਹਿਲਾਂ ਫ਼ਰਦ, NOC ਤੇ RERA ਨੰਬਰ ਖੁਦ ਚੈੱਕ ਕਰੋ।",
    items: [
      { emoji: "🏠", name: "ਘਰ / ਕੋਠੀ ਖਰੀਦ-ਵੇਚ", tag: "ਸਿੱਧੀ ਮਾਲਕ ਲਿਸਟ", waMsg: "ਘਰ / ਕੋਠੀ ਖਰੀਦਣ ਜਾਂ ਵੇਚਣ ਦੀ ਪ੍ਰਾਪਰਟੀ ਸੂਚਨਾ" },
      { emoji: "🏪", name: "ਦੁਕਾਨ / ਕਮਰਾ ਕਿਰਾਏ 'ਤੇ", tag: "Rent ਲਿਸਟਿੰਗ", waMsg: "ਦੁਕਾਨ ਜਾਂ ਕਮਰਾ ਕਿਰਾਏ 'ਤੇ (Rent) ਲੈਣਾ/ਦੇਣਾ" },
      { emoji: "🌾", name: "ਖੇਤੀਬਾੜੀ ਜ਼ਮੀਨ / ਠੇਕਾ", tag: "ਪਿੰਡਾਂ ਦੀ ਜ਼ਮੀਨ", waMsg: "ਖੇਤੀਬਾੜੀ ਜ਼ਮੀਨ ਜਾਂ ਠੇਕੇ ਦੀ ਸੂਚਨਾ" },
      { emoji: "📢", name: "ਮੁਫ਼ਤ ਪ੍ਰਾਪਰਟੀ ਐਡ ਲਗਾਓ", tag: "ਬੇਸਿਕ ਪੋਸਟ ₹0", waMsg: "ਮੈਂ ਆਪਣੀ ਪ੍ਰਾਪਰਟੀ ਦੀ ਐਡ ਨੋਟਿਸ ਬੋਰਡ 'ਤੇ ਲਗਾਉਣੀ ਹੈ" },
      { emoji: "📄", name: "ਫ਼ਰਦ / ਜਮਾਂਬੰਦੀ ਚੈੱਕ", tag: "ਅਸਲੀ ਸਰਕਾਰੀ ਲਿੰਕ", url: "https://jamabandi.punjab.gov.in/" },
      { emoji: "🛡️", name: "RERA ਪੰਜਾਬ ਚੈੱਕ", tag: "ਅਸਲੀ ਸਰਕਾਰੀ ਲਿੰਕ", url: "https://rera.punjab.gov.in/" },
    ],
    footerWaLabel: "ਪ੍ਰਾਪਰਟੀ ਦੀ ਮਸ਼ਹੂਰੀ WhatsApp 'ਤੇ ਭੇਜੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ COMBO APP ਪ੍ਰਾਪਰਟੀ ਨੋਟਿਸ ਬੋਰਡ 'ਤੇ ਐਡ ਲਗਾਉਣੀ ਹੈ।",
  },
  udyam: {
    title: "ਆਧਾਰ ਉਦਯੋਗ (ਉਦਯਮ / MSME)",
    subtitle: "ਦੁਕਾਨਦਾਰਾਂ ਤੇ ਛੋਟੇ ਕਾਰੋਬਾਰਾਂ ਲਈ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਸਹਾਇਤਾ",
    headerGradient: "linear-gradient(90deg, #4338CA, #6366F1)",
    notice: "ℹ️ ਸੂਚਨਾ: COMBO APP ਕੋਈ ਸਰਕਾਰੀ ਵੈੱਬਸਾਈਟ ਨਹੀਂ। ਸਰਕਾਰੀ ਪੋਰਟਲ 'ਤੇ ਉਦਯਮ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਫ਼ੀਸ ₹0 (ਮੁਫ਼ਤ) ਹੈ — ਫ਼ਾਰਮ ਟਾਈਪਿੰਗ/NIC ਕੋਡ ਮਦਦ ਲਈ ਸੇਵਾ ਚਾਰਜ ₹200–₹300।",
    items: [
      { emoji: "🌐", name: "ਸਰਕਾਰੀ ਪੋਰਟਲ (₹0 ਮੁਫ਼ਤ)", tag: "udyamregistration.gov.in", url: "https://udyamregistration.gov.in/" },
      { emoji: "📝", name: "ਨਵਾਂ ਉਦਯਮ ਫ਼ਾਰਮ ਮਦਦ", tag: "ਸੇਵਾ ਚਾਰਜ ₹200–₹300", waMsg: "ਨਵਾਂ ਉਦਯਮ (MSME) ਫ਼ਾਰਮ ਭਰਨ ਵਿੱਚ ਮਦਦ (ਸਰਕਾਰੀ ਫ਼ੀਸ ₹0)" },
      { emoji: "🔄", name: "ਉਦਯਮ ਸੋਧ / PDF ਪ੍ਰਿੰਟ", tag: "ਅੱਪਡੇਟ ਸਹਾਇਤਾ", waMsg: "ਉਦਯਮ ਸਰਟੀਫਿਕੇਟ ਸੋਧ ਜਾਂ PDF ਪ੍ਰਿੰਟ ਮਦਦ" },
      { emoji: "📲", name: "ਦੁਕਾਨ ਕੈਟਾਲਾਗ ਤੇ AI ਐਡ", tag: "WhatsApp ਸੈੱਟਅੱਪ", waMsg: "ਮੇਰੀ ਦੁਕਾਨ ਲਈ WhatsApp ਕੈਟਾਲਾਗ ਤੇ AI ਵੀਡੀਓ ਐਡ ਬਣਵਾਉਣੀ ਹੈ" },
    ],
    footerWaLabel: "ਉਦਯਮ ਫ਼ਾਰਮ ਮਦਦ ਲਈ WhatsApp ਕਰੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ ਉਦਯਮ / MSME (ਆਧਾਰ ਉਦਯੋਗ) ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਵਿੱਚ ਮਦਦ ਚਾਹੀਦੀ ਹੈ।",
  },
  insurance: {
    title: "ਇੰਸ਼ੋਰੈਂਸ ਸੇਵਾਵਾਂ (ਮੋਟਰ ਤੇ ਹੈਲਥ)",
    subtitle: "Authorized Turtlemint Advisor (PoSP) • ਕਈ ਕੰਪਨੀਆਂ ਦੇ ਰੇਟ ਤੁਲਨਾ",
    headerGradient: "linear-gradient(90deg, #0F766E, #0891B2)",
    notice: "🛡️ ਸੂਚਨਾ: Turtlemint IRDAI-ਰਜਿਸਟਰਡ ਬ੍ਰੋਕਰ ਰਾਹੀਂ ਪਾਲਿਸੀ। ਅਸੀਂ ਕਈ ਕੰਪਨੀਆਂ ਦੇ ਪਲਾਨ ਤੁਲਨਾ ਕਰਕੇ ਵਧੀਆ ਕੋਟ ਦੱਸਦੇ ਹਾਂ — ਕੋਈ ਲੁਕਵੀਂ ਫ਼ੀਸ ਨਹੀਂ।",
    items: [
      { emoji: "🏍️", name: "ਬਾਈਕ / ਸਕੂਟਰ ਇੰਸ਼ੋਰੈਂਸ", tag: "ਤੁਲਨਾ ਤੇ ਕੋਟ", waMsg: "ਬਾਈਕ / ਸਕੂਟਰ ਇੰਸ਼ੋਰੈਂਸ ਦਾ ਕੋਟ ਜਾਣਨਾ ਹੈ" },
      { emoji: "🚗", name: "ਕਾਰ ਇੰਸ਼ੋਰੈਂਸ", tag: "ਨਵੀਂ ਤੇ ਰਿਨਿਊ", waMsg: "ਕਾਰ ਇੰਸ਼ੋਰੈਂਸ ਦੇ ਕਈ ਕੰਪਨੀਆਂ ਦੇ ਰੇਟ ਤੁਲਨਾ ਕਰਨੇ ਹਨ" },
      { emoji: "🚚", name: "ਆਟੋ / ਟੈਂਪੂ / ਕਮਰਸ਼ੀਅਲ", tag: "ਕਮਰਸ਼ੀਅਲ ਗੱਡੀ", waMsg: "ਕਮਰਸ਼ੀਅਲ ਗੱਡੀ / ਆਟੋ ਇੰਸ਼ੋਰੈਂਸ ਦਾ ਕੋਟ" },
      { emoji: "🏥", name: "ਪਰਿਵਾਰਕ ਹੈਲਥ ਇੰਸ਼ੋਰੈਂਸ", tag: "Mediclaim ਪਲਾਨ", waMsg: "ਪਰਿਵਾਰਕ ਹੈਲਥ ਇੰਸ਼ੋਰੈਂਸ (Mediclaim) ਪਲਾਨ ਤੁਲਨਾ" },
      { emoji: "⏰", name: "ਰਿਨਿਊਅਲ ਰਿਮਾਈਂਡਰ", tag: "ਮਿਆਦ ਖ਼ਤਮ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ", waMsg: "ਮੈਨੂੰ ਆਪਣੀ ਪਾਲਿਸੀ ਦਾ ਰਿਨਿਊਅਲ ਚੈੱਕ ਕਰਵਾਉਣਾ ਹੈ" },
    ],
    footerWaLabel: "ਆਪਣਾ ਇੰਸ਼ੋਰੈਂਸ ਕੋਟ WhatsApp 'ਤੇ ਲਓ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ Turtlemint ਰਾਹੀਂ ਇੰਸ਼ੋਰੈਂਸ ਪਲਾਨ ਤੁਲਨਾ ਕਰਵਾਉਣਾ ਹੈ।",
  },
  pancard: {
    title: "PAN ਕਾਰਡ ਸੇਵਾ ਤੇ ਅਸਲੀ ਲਿੰਕ",
    subtitle: "ਮੁਫ਼ਤ Instant e-PAN ਜਾਂ ਨਵਾਂ / ਸੋਧ ਫ਼ਾਰਮ ਮਦਦ",
    headerGradient: "linear-gradient(90deg, #1E3A8A, #475569)",
    notice: "ℹ️ ਸੂਚਨਾ: COMBO APP ਕੋਈ ਸਰਕਾਰੀ ਸਾਈਟ ਨਹੀਂ। Instant e-PAN: ₹0 • ਸਰਕਾਰੀ ਫ਼ੀਸ: ₹101–₹107 • ਫ਼ਾਰਮ ਮਦਦ ਕੁੱਲ ₹140। ਅਸੀਂ ਕੋਈ ਦਸਤਾਵੇਜ਼/OTP ਸੇਵ ਨਹੀਂ ਕਰਦੇ।",
    items: [
      { emoji: "⚡", name: "Instant e-PAN (₹0)", tag: "incometax.gov.in", url: "https://www.incometax.gov.in/" },
      { emoji: "🏛️", name: "UTIITSL ਪੋਰਟਲ", tag: "pan.utiitsl.com", url: "https://www.pan.utiitsl.com/" },
      { emoji: "🌐", name: "Protean (NSDL) ਪੋਰਟਲ", tag: "₹101–₹107 ਸਰਕਾਰੀ", url: "https://onlineservices.proteantech.in/paam/endUserRegisterContact.html" },
      { emoji: "🆕", name: "ਨਵਾਂ PAN ਮਦਦ (₹140*)", tag: "ਸਰਕਾਰੀ ਫ਼ੀਸ ਸ਼ਾਮਲ", waMsg: "ਨਵਾਂ PAN ਕਾਰਡ ਅਪਲਾਈ ਕਰਨ ਵਿੱਚ ਮਦਦ (₹140*)" },
      { emoji: "✏️", name: "PAN ਸੋਧ / ਰੀ-ਪ੍ਰਿੰਟ", tag: "ਨਾਮ/ਜਨਮ ਤਰੀਕ", waMsg: "PAN ਕਾਰਡ ਸੋਧ / ਰੀ-ਪ੍ਰਿੰਟ ਵਿੱਚ ਮਦਦ" },
    ],
    footerWaLabel: "PAN ਕਾਰਡ ਮਦਦ ਲਈ WhatsApp ਕਰੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ PAN ਕਾਰਡ ਅਪਲਾਈ/ਸੋਧ ਬਾਰੇ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ।",
  },
  bijli: {
    title: "ਬਿਜਲੀ ਬਿੱਲ (PSPCL ਪੰਜਾਬ)",
    subtitle: "ਸਿੱਧਾ ਸਰਕਾਰੀ ਪੋਰਟਲ 'ਤੇ ਬਿੱਲ ਦੇਖੋ ਤੇ ਭਰੋ",
    headerGradient: "linear-gradient(90deg, #D97706, #F59E0B)",
    notice: "ℹ️ ਸੂਚਨਾ: COMBO APP ਕੋਈ ਸਰਕਾਰੀ ਵੈੱਬਸਾਈਟ ਨਹੀਂ। ਆਪਣਾ PSPCL ਬਿਜਲੀ ਬਿੱਲ ਸਿੱਧਾ billpayment.pspcl.in 'ਤੇ ₹0 ਵਾਧੂ ਫ਼ੀਸ ਨਾਲ ਭਰੋ।",
    items: [
      { emoji: "⚡", name: "PSPCL ਬਿੱਲ ਭਰੋ (ਸਿੱਧਾ)", tag: "billpayment.pspcl.in", url: "https://billpayment.pspcl.in/" },
      { emoji: "🧾", name: "ਬਿੱਲ ਭਰਨ ਵਿੱਚ ਮਦਦ", tag: "WhatsApp ਸਹਾਇਤਾ", waMsg: "ਮੈਨੂੰ ਆਪਣਾ PSPCL ਬਿਜਲੀ ਬਿੱਲ ਦੇਖਣ / ਭਰਨ ਵਿੱਚ ਮਦਦ ਚਾਹੀਦੀ ਹੈ" },
      { emoji: "🔌", name: "ਨਵਾਂ ਮੀਟਰ / ਲੋਡ / ਨਾਮ", tag: "ਜਾਣਕਾਰੀ ਮਦਦ", waMsg: "ਮੈਨੂੰ ਨਵੇਂ ਬਿਜਲੀ ਮੀਟਰ ਜਾਂ ਲੋਡ ਵਧਾਉਣ ਬਾਰੇ ਮਦਦ ਚਾਹੀਦੀ ਹੈ" },
      { emoji: "📞", name: "ਬਿਜਲੀ ਸ਼ਿਕਾਇਤ ਜਾਣਕਾਰੀ", tag: "1912 ਹੈਲਪਲਾਈਨ", waMsg: "ਬਿਜਲੀ ਬਿੱਲ ਜਾਂ ਮੀਟਰ ਸ਼ਿਕਾਇਤ ਬਾਰੇ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ" },
    ],
    footerWaLabel: "ਬਿਜਲੀ ਬਿੱਲ ਮਦਦ ਲਈ WhatsApp ਕਰੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ PSPCL ਬਿਜਲੀ ਬਿੱਲ ਬਾਰੇ ਮਦਦ ਚਾਹੀਦੀ ਹੈ।",
  },
  service: {
    title: "ਗੱਡੀ / ਬਾਈਕ ਸਰਵਿਸ ਤੇ ਪੰਕਚਰ",
    subtitle: "ਪਾਰਕਿੰਗ 'ਚ ਖੜ੍ਹੀ ਗੱਡੀ ਦੀ ਸਰਵਿਸ ਤੇ ਆਨ-ਰੋਡ ਐਮਰਜੈਂਸੀ ਮਦਦ",
    headerGradient: "linear-gradient(90deg, #172554, #1D4ED8)",
    notice: "📍 ਤੁਰੰਤ ਮਦਦ ਲਈ WhatsApp 'ਤੇ ਆਪਣੀ Live Location ਤੇ ਗੱਡੀ/ਬਾਈਕ ਦਾ ਨਾਮ ਭੇਜੋ!",
    items: [
      { emoji: "🚗", name: "ਕਾਰ ਪਾਰਕਿੰਗ ਸਰਵਿਸ", tag: "ਘਰ / ਪਾਰਕਿੰਗ 'ਚ", waMsg: "ਕਾਰ ਦੀ ਪਾਰਕਿੰਗ 'ਚ ਖੜ੍ਹੀ ਸਰਵਿਸ" },
      { emoji: "🏍️", name: "ਬਾਈਕ / ਸਕੂਟਰ ਸਰਵਿਸ", tag: "ਹੋਮ ਸਰਵਿਸ", waMsg: "ਬਾਈਕ / ਸਕੂਟਰ ਦੀ ਘਰ ਬੈਠੇ ਸਰਵਿਸ" },
      { emoji: "🛞", name: "ਆਨ-ਰੋਡ ਪੰਕਚਰ ਮਦਦ", tag: "ਤੁਰੰਤ ਮਕੈਨਿਕ", waMsg: "ਆਨ-ਰੋਡ ਐਮਰਜੈਂਸੀ ਪੰਕਚਰ ਮਦਦ (Live Location ਭੇਜ ਰਿਹਾ ਹਾਂ)" },
      { emoji: "🔧", name: "ਐਮਰਜੈਂਸੀ ਮਕੈਨਿਕ", tag: "ਰਸਤੇ 'ਚ ਖ਼ਰਾਬ", waMsg: "ਰਸਤੇ 'ਚ ਗੱਡੀ/ਬਾਈਕ ਖ਼ਰਾਬ ਹੋ ਗਈ ਹੈ — ਮਕੈਨਿਕ ਚਾਹੀਦਾ ਹੈ" },
      { emoji: "🔋", name: "ਬੈਟਰੀ ਜੰਪ-ਸਟਾਰਟ", tag: "ਡੇਡ ਬੈਟਰੀ ਮਦਦ", waMsg: "ਗੱਡੀ/ਬਾਈਕ ਬੈਟਰੀ ਜੰਪ-ਸਟਾਰਟ ਜਾਂ ਚੈੱਕ" },
      { emoji: "🛢️", name: "ਇੰਜਣ ਆਇਲ ਤੇ ਫ਼ਿਲਟਰ", tag: "ਬ੍ਰੈਂਡਿਡ ਸਰਵਿਸ", waMsg: "ਇੰਜਣ ਆਇਲ ਤੇ ਫ਼ਿਲਟਰ ਚੇਂਜ" },
    ],
    footerWaLabel: "ਤੁਰੰਤ ਮਕੈਨਿਕ / ਪੰਕਚਰ ਬੁਲਾਓ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ ਗੱਡੀ/ਬਾਈਕ ਸਰਵਿਸ ਜਾਂ ਪੰਕਚਰ ਮਦਦ ਚਾਹੀਦੀ ਹੈ।",
  },
  carwash: {
    title: "ਕਾਰ ਤੇ ਬਾਈਕ ਵਾਸ਼ ਸੇਵਾ",
    subtitle: "ਘਰ ਬੈਠੇ ਚਮਕਦੀ ਗੱਡੀ — ਲੋਕਲ ਵਾਸ਼ ਪਾਰਟਨਰ ਰਾਹੀਂ!",
    headerGradient: "linear-gradient(90deg, #0284C7, #06B6D4)",
    notice: "*ਸਲਾਟ ਤੇ ਰੇਟ ਗੱਡੀ ਦੇ ਸਾਈਜ਼ (Hatchback/SUV/Bike) ਤੇ ਏਰੀਆ ਮੁਤਾਬਕ।",
    items: [
      { emoji: "🚿", name: "ਡੋਰਸਟੈੱਪ ਕਾਰ ਵਾਸ਼", tag: "ਘਰ ਦੇ ਬਾਹਰ", waMsg: "ਡੋਰਸਟੈੱਪ ਕਾਰ ਵਾਸ਼ ਬੁਕਿੰਗ" },
      { emoji: "🫧", name: "ਫ਼ੋਮ ਵਾਸ਼ ਤੇ ਸ਼ਾਈਨ", tag: "ਡੀਪ ਕਲੀਨ", waMsg: "ਕਾਰ ਫ਼ੋਮ ਵਾਸ਼ ਤੇ ਸ਼ਾਈਨ" },
      { emoji: "🧹", name: "ਇੰਟੀਰੀਅਰ ਵੈਕਿਊਮ", tag: "ਸੀਟਾਂ ਤੇ ਮੈਟ", waMsg: "ਕਾਰ ਇੰਟੀਰੀਅਰ ਵੈਕਿਊਮ ਤੇ ਸਫ਼ਾਈ" },
      { emoji: "🏍️", name: "ਬਾਈਕ / ਸਕੂਟਰ ਵਾਸ਼", tag: "ਫ਼ੋਮ + ਪੋਲਿਸ਼", waMsg: "ਬਾਈਕ / ਸਕੂਟਰ ਵਾਸ਼" },
      { emoji: "✨", name: "ਵੈਕਸ ਤੇ ਬਾਡੀ ਪੋਲਿਸ਼", tag: "ਸ਼ੋਅਰੂਮ ਚਮਕ", waMsg: "ਕਾਰ ਵੈਕਸ ਤੇ ਬਾਡੀ ਪੋਲਿਸ਼" },
      { emoji: "📅", name: "ਮਹੀਨਾਵਾਰ ਵਾਸ਼ ਪੈਕ", tag: "ਬੱਚਤ ਆਫ਼ਰ", waMsg: "ਮਹੀਨਾਵਾਰ ਕਾਰ ਵਾਸ਼ ਪੈਕ ਦਾ ਰੇਟ ਦੱਸੋ" },
    ],
    footerWaLabel: "ਕਾਰ / ਬਾਈਕ ਵਾਸ਼ ਬੁੱਕ ਕਰੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ ਕਾਰ / ਬਾਈਕ ਵਾਸ਼ ਬੁੱਕ ਕਰਨੀ ਹੈ।",
  },
  more: {
    title: "ਹੋਰ ਸਾਰੀਆਂ ਜ਼ਰੂਰੀ ਸੇਵਾਵਾਂ",
    subtitle: "ਰੋਜ਼ਾਨਾ ਲੋੜ, ਸੇਵਾ ਕੇਂਦਰ ਤੇ ₹0 ਪਿੰਡ ਪਾਰਟਨਰ",
    headerGradient: "linear-gradient(90deg, #7C3AED, #A855F7)",
    notice: "✨ ਹੇਠਾਂ ਸਾਰੇ ਸਰਕਾਰੀ ਲਿੰਕ ਅਸਲੀ .gov.in ਪੋਰਟਲ 'ਤੇ ਖੁੱਲ੍ਹਦੇ ਹਨ (COMBO APP ਕੋਈ ਸਰਕਾਰੀ ਸਾਈਟ ਨਹੀਂ)।",
    items: [
      { emoji: "🥛", name: "ਤਾਜ਼ਾ ਦੁੱਧ, ਦਹੀਂ ਤੇ ਸਬਜ਼ੀ", tag: "ਸਵੇਰ ਦੀ ਸੇਵਾ", waMsg: "ਰੋਜ਼ਾਨਾ ਤਾਜ਼ਾ ਦੁੱਧ, ਦਹੀਂ ਤੇ ਸਬਜ਼ੀ-ਫ਼ਲ ਸਪਲਾਈ" },
      { emoji: "🔌", name: "ਇਲੈਕਟ੍ਰੀਸ਼ੀਅਨ / ਪਲੰਬਰ", tag: "ਗੀਜ਼ਰ ਤੇ RO ਰਿਪੇਅਰ", waMsg: "ਇਲੈਕਟ੍ਰੀਸ਼ੀਅਨ, ਪਲੰਬਰ, ਗੀਜ਼ਰ ਜਾਂ RO ਰਿਪੇਅਰ" },
      { emoji: "💧", name: "20L RO ਪਾਣੀ ਦਾ ਕੈਂਪਰ", tag: "ਘਰ ਤੇ ਪ੍ਰੋਗਰਾਮ", waMsg: "20L RO ਪਾਣੀ ਦਾ ਕੈਂਪਰ" },
      { emoji: "🛺", name: "ਆਟੋ / ਈ-ਰਿਕਸ਼ਾ / ਟੈਕਸੀ", tag: "ਮੋਰਿੰਡਾ/ਰੋਪੜ/ਸ਼ਹਿਰ", waMsg: "ਆਟੋ, ਈ-ਰਿਕਸ਼ਾ ਜਾਂ ਟੈਕਸੀ ਬੁਕਿੰਗ" },
      { emoji: "👗", name: "ਵਿਆਹ ਲਈ ਰੈਂਟ ਡਰੈੱਸਾਂ", tag: "ਲਹਿੰਗਾ / ਸ਼ੇਰਵਾਨੀ", waMsg: "ਵਿਆਹ-ਸ਼ਾਦੀ ਲਈ ਰੈਂਟ 'ਤੇ ਡਰੈੱਸਾਂ" },
      { emoji: "🤝", name: "ਪਿੰਡ ਪਾਰਟਨਰ ਬਣੋ (₹0)", tag: "ਘਰ ਬੈਠੇ ਕਮਾਈ", waMsg: "ਮੈਂ COMBO APP ਪਿੰਡ ਪਾਰਟਨਰ (₹0 ਫ਼ੀਸ) ਬਣਨਾ ਚਾਹੁੰਦਾ/ਚਾਹੁੰਦੀ ਹਾਂ" },
      { emoji: "🏥", name: "₹10 ਲੱਖ ਸਿਹਤ ਕਾਰਡ", tag: "sha.punjab.gov.in", url: "https://sha.punjab.gov.in/" },
      { emoji: "🔎", name: "ਸੇਵਾ ਕੇਂਦਰ / ਸਕੀਮਾਂ", tag: "eservices / myScheme", url: "https://www.myscheme.gov.in/" },
    ],
    footerWaLabel: "ਕੋਈ ਵੀ ਹੋਰ ਸੇਵਾ WhatsApp 'ਤੇ ਪੁੱਛੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ COMBO APP ਦੀਆਂ ਹੋਰ ਸੇਵਾਵਾਂ ਬਾਰੇ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ।",
  },
};

const LAUNCHER_TILES: Array<{
  key: AppCategoryKey;
  title: string;
  sub: string;
  subColor: string;
  orbGradient: string;
  iconColor?: string;
  icon: React.ReactNode;
}> = [
  {
    key: "daily",
    title: "ਰੋਜ਼ਾਨਾ ਸਮਾਨ",
    sub: "ਬੈਲਟ, ਜੁੱਤੇ • 12+",
    subColor: "#1D4ED8",
    orbGradient: "linear-gradient(135deg, #1E40AF, #3B82F6)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 8h12l1 12H5L6 8z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 8V6a3 3 0 016 0v2" />
      </svg>
    ),
  },
  {
    key: "fastfood",
    title: "ਫ਼ਾਸਟ ਫ਼ੂਡ",
    sub: "20 ਮਿੰਟ • 12 ਚੀਜ਼ਾਂ",
    subColor: "#EA580C",
    orbGradient: "linear-gradient(135deg, #EA580C, #FB923C)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 11a8 8 0 0116 0H4z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 14h18" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 17h14a2 2 0 01-2 2H7a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    key: "kirana",
    title: "ਕਿਰਾਨਾ",
    sub: "ਰਾਸ਼ਨ ਤੇ ਪਰਚੀ",
    subColor: "#047857",
    orbGradient: "linear-gradient(135deg, #0F766E, #16A34A)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h2l2.4 10.5a2 2 0 002 1.5h8.2a2 2 0 002-1.6L21 8H6" />
        <circle cx="9.5" cy="19.5" r="1.5" />
        <circle cx="17.5" cy="19.5" r="1.5" />
      </svg>
    ),
  },
  {
    key: "cosmetic",
    title: "ਕਾਸਮੈਟਿਕਸ",
    sub: "ਸ਼ਿੰਗਾਰ ਤੇ ਕਲਿੱਪ",
    subColor: "#DB2777",
    orbGradient: "linear-gradient(135deg, #DB2777, #EC4899)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
      </svg>
    ),
  },
  {
    key: "property",
    title: "ਪ੍ਰਾਪਰਟੀ",
    sub: "ਖਰੀਦ • ਕਿਰਾਇਆ",
    subColor: "#B45309",
    orbGradient: "linear-gradient(135deg, #B45309, #F59E0B)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 9.5V20a1 1 0 001 1h12a1 1 0 001-1V9.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 21v-6h5v6" />
      </svg>
    ),
  },
  {
    key: "udyam",
    title: "ਆਧਾਰ ਉਦਯੋਗ",
    sub: "ਉਦਯਮ • ₹0*",
    subColor: "#4338CA",
    orbGradient: "linear-gradient(135deg, #4338CA, #6366F1)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 9l1.5-5h13L20 9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 9a2.6 2.6 0 005.3 0A2.6 2.6 0 0014.7 9 2.6 2.6 0 0020 9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 11.5V20h14v-8.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20v-4.5h4V20" />
      </svg>
    ),
  },
  {
    key: "insurance",
    title: "ਇੰਸ਼ੋਰੈਂਸ",
    sub: "ਮੋਟਰ ਤੇ ਹੈਲਥ",
    subColor: "#0F766E",
    orbGradient: "linear-gradient(135deg, #0F766E, #0891B2)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 3.5V12c0 4.8-3.4 8-8 9.5C7.4 20 4 16.8 4 12V6.5L12 3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    key: "pancard",
    title: "PAN ਕਾਰਡ",
    sub: "₹0* / ₹140 ਮਦਦ",
    subColor: "#475569",
    orbGradient: "linear-gradient(135deg, #1E3A8A, #475569)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <circle cx="8.5" cy="11" r="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 15.5c.6-1 1.5-1.5 2.5-1.5s1.9.5 2.5 1.5" />
        <path strokeLinecap="round" d="M13.5 10h4.5M13.5 13.5h4.5" />
      </svg>
    ),
  },
  {
    key: "bijli",
    title: "ਬਿਜਲੀ ਬਿੱਲ",
    sub: "PSPCL ਲਿੰਕ",
    subColor: "#D97706",
    orbGradient: "linear-gradient(135deg, #D97706, #FACC15)",
    iconColor: "#172554",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
      </svg>
    ),
  },
  {
    key: "service",
    title: "ਗੱਡੀ ਸਰਵਿਸ",
    sub: "ਮਕੈਨਿਕ • ਪੰਕਚਰ",
    subColor: "#1E3A8A",
    orbGradient: "linear-gradient(135deg, #172554, #1D4ED8)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.7 6.3a4 4 0 00-5.4 5.4l-5.3 5.3a1.8 1.8 0 002.6 2.6l5.3-5.3a4 4 0 005.4-5.4l-2.3 2.3-2.6-2.6 2.3-2.3z" />
      </svg>
    ),
  },
  {
    key: "carwash",
    title: "ਕਾਰ ਵਾਸ਼",
    sub: "ਫ਼ੋਮ • ਡੋਰਸਟੈੱਪ",
    subColor: "#0369A1",
    orbGradient: "linear-gradient(135deg, #0284C7, #06B6D4)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3s6 6.8 6 11a6 6 0 11-12 0c0-4.2 6-11 6-11z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 14.5a2.5 2.5 0 002.5 2.5" />
      </svg>
    ),
  },
  {
    key: "more",
    title: "ਹੋਰ ਸੇਵਾਵਾਂ",
    sub: "ਆਟੋ, RO, ਦੁੱਧ",
    subColor: "#7E22CE",
    orbGradient: "linear-gradient(135deg, #7C3AED, #A855F7)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
      </svg>
    ),
  },
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function buildWhatsAppUrl(message: string, customPhone?: string | null): string {
  const cleaned = customPhone ? String(customPhone).replace(/\D/g, "") : "";
  if (cleaned.length === 10 && /^[6-9]/.test(cleaned)) {
    return `https://wa.me/91${cleaned}?text=${encodeURIComponent(message)}`;
  }
  if (cleaned.length === 12 && cleaned.startsWith("91")) {
    return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
  }
  if (customPhone === null) {
    return `https://wa.me/?text=${encodeURIComponent(message)}`;
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function getDefaultMkState(orderId = "CB-1001"): MkState {
  return {
    orderId,
    customerName: "",
    customerPhone: "",
    customerAddress: "ਚਮਕੌਰ ਸਾਹਿਬ",
    customerNote: "",
    discount: 0,
    deliveryCharge: 0,
    items: [
      { id: 1, title: "ਆਟਾ (ਚੱਕੀ / ਬ੍ਰੈਂਡ)", qty: "10 ਕਿਲੋ", rate: 380, available: true, note: "" },
      { id: 2, title: "ਬਾਸਮਤੀ ਚੌਲ", qty: "5 ਕਿਲੋ", rate: 450, available: true, note: "" },
      { id: 3, title: "ਸਰ੍ਹੋਂ ਦਾ ਤੇਲ", qty: "2 ਲੀਟਰ", rate: 320, available: true, note: "" },
    ],
    nextId: 4,
  };
}

function createOrderId(): string {
  return `CB-${Math.floor(1000 + Math.random() * 9000)}`;
}

function computeBillSummary(bill: MkState) {
  let subtotal = 0;
  let availCount = 0;
  bill.items.forEach((it) => {
    if (it.available) {
      availCount++;
      subtotal += Math.max(0, Number(it.rate) || 0);
    }
  });
  const discount = Math.max(0, Number(bill.discount) || 0);
  const delivery = Math.max(0, Number(bill.deliveryCharge) || 0);
  const finalTotal = Math.max(0, subtotal - discount + delivery);
  return {
    subtotal,
    discount,
    delivery,
    finalTotal,
    availCount,
    totalCount: bill.items.length,
  };
}

function encodeShareData(obj: SharePayload): string {
  try {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let binary = "";
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  } catch {
    return "";
  }
}

function decodeShareData(str: string): SharePayload | null {
  try {
    let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
    while (base64.length % 4) base64 += "=";
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes)) as SharePayload;
  } catch {
    return null;
  }
}

function buildSharePayload(bill: MkState): SharePayload {
  return {
    id: bill.orderId,
    n: bill.customerName,
    p: bill.customerPhone,
    a: bill.customerAddress,
    nt: bill.customerNote,
    d: Number(bill.discount) || 0,
    dc: Number(bill.deliveryCharge) || 0,
    it: bill.items.map((x) => ({
      t: x.title,
      q: x.qty,
      r: Math.max(0, Number(x.rate) || 0),
      ok: x.available ? 1 : 0,
      m: x.note || "",
    })),
  };
}

function inflateSharePayload(data: SharePayload | null): MkState | null {
  if (!data || !Array.isArray(data.it)) return null;
  return {
    orderId: data.id || "CB-1001",
    customerName: data.n || "",
    customerPhone: data.p || "",
    customerAddress: data.a || "ਚਮਕੌਰ ਸਾਹਿਬ",
    customerNote: data.nt || "",
    discount: Number(data.d) || 0,
    deliveryCharge: Number(data.dc) || 0,
    items: data.it.map((x, idx) => ({
      id: idx + 1,
      title: x.t || "ਸਮਾਨ",
      qty: x.q || "",
      rate: Number(x.r) || 0,
      available: x.ok !== 0,
      note: x.m || "",
    })),
    nextId: data.it.length + 1,
  };
}

function copyTextSafely(text: string): boolean {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

// ============================================================================
// MAIN NEXT.JS PAGE COMPONENT
// ============================================================================

export default function ComboAppPage() {
  // Promo Toast (for top 3 dark navy & gold sections)
  const [promoToast, setPromoToast] = useState<string | null>(null);
  const showPromoToast = (msg: string) => {
    setPromoToast(msg);
    setTimeout(() => setPromoToast(null), 2600);
  };

  const handlePromoShare = async () => {
    const shareUrl =
      typeof window !== "undefined"
        ? window.location.href
        : "https://combo-lac-six.vercel.app/";
    const shareText =
      "ਰੂਪਨਗਰ ਸਵੀਪ ₹50,000 ਮੁਕਾਬਲਾ ਵੀਡੀਓ, ਤਾਜ਼ਾ ਗਰਮ ਗੁੜ (35 ਕਿਲੋਮੀਟਰ) ਅਤੇ ਦਿਲਜੀਤ ਕੰਸਰਟ ਕਾਂਬੋ — ਸ਼ੇਅਰ ਕਰੋ ਅਤੇ ਲੱਕੀ ਪ੍ਰਾਈਜ਼ ਜਿੱਤੋ!";

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Combo — ਸ੍ਰੀ ਚਮਕੌਰ ਸਾਹਿਬ / ਰੂਪਨਗਰ",
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // fallback below
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showPromoToast("ਲਿੰਕ ਕਾਪੀ ਹੋ ਗਿਆ");
    } catch {
      showPromoToast("ਲਿੰਕ ਸ਼ੇਅਰ ਕਰਨ ਲਈ ਤਿਆਰ ਹੈ");
    }
  };

  // Callback Form state
  const [callbackPhone, setCallbackPhone] = useState("");
  const [callbackError, setCallbackError] = useState("");
  const [callbackReadyPhone, setCallbackReadyPhone] = useState<string | null>(null);

  // Budget Calculator state
  const [budgetChips, setBudgetChips] = useState<BudgetChip[]>(INITIAL_BUDGET_CHIPS);
  const [budgetInput, setBudgetInput] = useState("1000");
  const [budgetError, setBudgetError] = useState("");
  const [budgetResult, setBudgetResult] = useState<{
    discountPct: number;
    itemsText: string;
    budget: number;
    savings: number;
    estimatedMrp: number;
    waUrl: string;
  } | null>(null);

  // Monthly Kirana Parchi state
  const [mkState, setMkState] = useState<MkState>(() => getDefaultMkState("CB-1001"));
  const [mkHydrated, setMkHydrated] = useState(false);
  const [mkTab, setMkTab] = useState<MkTab>("customer");
  const [mkConfirmSnapshot, setMkConfirmSnapshot] = useState<MkState | null>(null);
  const [mkToast, setMkToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Customer tab form inputs
  const [customName, setCustomName] = useState("");
  const [customQty, setCustomQty] = useState("");

  // Shopkeeper tab form inputs
  const [pasteBox, setPasteBox] = useState("");
  const [shopAddName, setShopAddName] = useState("");
  const [shopAddQty, setShopAddQty] = useState("");
  const [shopAddRate, setShopAddRate] = useState("");

  // Confirmation tab states
  const [confirmBannerText, setConfirmBannerText] = useState("");
  const [showChangeNote, setShowChangeNote] = useState(false);
  const [changeNoteText, setChangeNoteText] = useState("");

  // Combo Filter Grid
  const [activeCategory, setActiveCategory] = useState("ਸਭ");

  // 12-Icon App Launcher Modal
  const [activeModalKey, setActiveModalKey] = useState<AppCategoryKey | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(MK_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as MkState;
        if (parsed && Array.isArray(parsed.items)) {
          setMkState(parsed);
        }
      } else {
        setMkState(getDefaultMkState(createOrderId()));
      }
    } catch {
      setMkState(getDefaultMkState(createOrderId()));
    }
    setMkHydrated(true);

    const checkHash = () => {
      const hash = window.location.hash || "";
      if (hash.startsWith("#confirm=")) {
        const inflated = inflateSharePayload(
          decodeShareData(hash.slice("#confirm=".length))
        );
        if (inflated) {
          setMkConfirmSnapshot(inflated);
          setMkTab("confirm");
          setTimeout(() => {
            document
              .getElementById("monthly-kirana")
              ?.scrollIntoView({ behavior: "smooth" });
          }, 120);
        }
      }
    };

    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => {
      window.removeEventListener("hashchange", checkHash);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!mkHydrated) return;
    try {
      window.localStorage.setItem(MK_STORAGE_KEY, JSON.stringify(mkState));
    } catch {
      // Ignore storage quota errors
    }
  }, [mkState, mkHydrated]);

  useEffect(() => {
    if (!activeModalKey) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModalKey(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeModalKey]);

  const showToast = (message: string, type: ToastState["type"] = "info") => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setMkToast({ message, type });
    toastTimerRef.current = setTimeout(() => setMkToast(null), 3200);
  };

  const defaultWaUrl = useMemo(() => buildWhatsAppUrl(DEFAULT_WA_MSG), []);

  const handleImgError = (
    e: React.SyntheticEvent<HTMLImageElement>,
    label: string,
    size = "320x320"
  ) => {
    const img = e.currentTarget;
    img.onerror = null;
    img.src = `https://placehold.co/${size}/FFF7ED/EA580C?text=${encodeURIComponent(label)}`;
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = callbackPhone.replace(/\D/g, "").slice(0, 10);
    setCallbackPhone(raw);
    if (!/^[6-9]\d{9}$/.test(raw)) {
      setCallbackError("ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ 10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਲਿਖੋ।");
      setCallbackReadyPhone(null);
      return;
    }
    setCallbackError("");
    setCallbackReadyPhone(raw);
  };

  const toggleBudgetChip = (id: string) => {
    setBudgetChips((prev) => {
      const target = prev.find((c) => c.id === id);
      if (!target) return prev;
      const activeCount = prev.filter((c) => c.active).length;
      if (target.active && activeCount === 1) return prev;
      return prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c));
    });
  };

  const calculateOffer = () => {
    const budget = Math.floor(Number(budgetInput));
    if (!budget || budget < 100) {
      setBudgetError("ਕਿਰਪਾ ਕਰਕੇ ਘੱਟੋ-ਘੱਟ ₹100 ਦਾ ਬਜਟ ਲਿਖੋ।");
      setBudgetResult(null);
      return;
    }
    setBudgetError("");
    const selectedLabels = budgetChips.filter((i) => i.active).map((i) => i.label);
    let discountPct = 15;
    if (budget >= 3000) discountPct = 38;
    else if (budget >= 1500) discountPct = 30;
    else if (budget >= 750) discountPct = 22;
    if (selectedLabels.length >= 2) discountPct = Math.min(45, discountPct + 5);

    const estimatedMrp = Math.round(budget / (1 - discountPct / 100));
    const savings = estimatedMrp - budget;
    const itemsText = selectedLabels.join(", ");
    const offerMsg = `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ COMBO APP (ਚਮਕੌਰ ਸਾਹਿਬ) ਤੋਂ ਮੇਰੇ ਬਜਟ ਮੁਤਾਬਕ ਆਫ਼ਰ ਚਾਹੀਦਾ ਹੈ:\n• ਸਮਾਨ: ${itemsText}\n• ਬਜਟ: ₹${budget}\n• ਅੰਦਾਜ਼ਨ ਛੋਟ: ${discountPct}% (ਬੱਚਤ ₹${savings})\nਕਿਰਪਾ ਕਰਕੇ ਵਧੀਆ ਕੋਂਬੋ ਭੇਜੋ!`;

    setBudgetResult({
      discountPct,
      itemsText,
      budget,
      savings,
      estimatedMrp,
      waUrl: buildWhatsAppUrl(offerMsg),
    });
  };

  const getConfirmLinkUrl = (bill: MkState): string => {
    if (typeof window === "undefined") return "";
    const token = encodeShareData(buildSharePayload(bill));
    if (!token) return "";
    if (
      window.location.protocol === "http:" ||
      window.location.protocol === "https:"
    ) {
      return `${window.location.href.split("#")[0]}#confirm=${token}`;
    }
    return "";
  };

  const customerToShopWaUrl = useMemo(() => {
    const lines = mkState.items.map((it, i) => `${i + 1}. ${it.title} - ${it.qty}`);
    const msg = [
      "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ COMBO APP!",
      `ਮੇਰੀ ਮਹੀਨੇ ਦੀ ਇਕੱਠੀ ਕਿਰਾਨਾ ਪਰਚੀ (${mkState.orderId}):`,
      "",
      lines.length ? lines.join("\n") : "(ਕੋਈ ਸਮਾਨ ਨਹੀਂ)",
      "",
      `👤 ਨਾਮ: ${mkState.customerName || "ਲਿਖਿਆ ਨਹੀਂ"}`,
      `📞 ਫ਼ੋਨ: ${mkState.customerPhone || "ਲਿਖਿਆ ਨਹੀਂ"}`,
      `📍 ਪਤਾ: ${mkState.customerAddress || "ਚਮਕੌਰ ਸਾਹਿਬ"}`,
      mkState.customerNote ? `📝 ਨੋਟ: ${mkState.customerNote}` : "",
      "",
      "ਕਿਰਪਾ ਕਰਕੇ ਇਨ੍ਹਾਂ ਸੌਦਿਆਂ ਦੇ ਰੇਟ ਲਾ ਕੇ ਪੱਕੀ ਲਿਸਟ ਵਾਪਸ ਭੇਜੋ ਤਾਂ ਜੋ ਮੈਂ ਕਨਫਰਮ ਕਰ ਸਕਾਂ।",
    ]
      .filter((l, i, arr) => !(l === "" && arr[i - 1] === ""))
      .join("\n");
    return buildWhatsAppUrl(msg);
  }, [mkState]);

  const shopSummary = useMemo(() => computeBillSummary(mkState), [mkState]);

  const shopToCustomerWaUrl = useMemo(() => {
    const lines = mkState.items.map((it, i) => {
      if (!it.available)
        return `${i + 1}. ❌ ${it.title} (${it.qty}) — ਉਪਲਬਧ ਨਹੀਂ`;
      const extra = it.note ? ` [${it.note}]` : "";
      return `${i + 1}. ✅ ${it.title} (${it.qty})${extra} — ₹${Math.max(
        0,
        Number(it.rate) || 0
      )}`;
    });
    const confirmLink = mkHydrated ? getConfirmLinkUrl(mkState) : "";
    const msg = [
      `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ${mkState.customerName || "ਜੀ"}!`,
      `COMBO APP ਵੱਲੋਂ ਤੁਹਾਡੀ ਮਹੀਨਾਵਾਰ ਕਿਰਾਨਾ ਪਰਚੀ (${mkState.orderId}) ਦੇ ਰੇਟ ਤਿਆਰ ਹਨ:`,
      "",
      lines.join("\n"),
      "",
      `ਸਮਾਨ ਦਾ ਜੋੜ: ₹${shopSummary.subtotal}`,
      shopSummary.discount > 0 ? `ਛੋਟ (Discount): -₹${shopSummary.discount}` : "",
      `ਡਿਲੀਵਰੀ: ${
        shopSummary.delivery > 0 ? "₹" + shopSummary.delivery : "ਫ਼੍ਰੀ (₹0)"
      }`,
      `💰 ਪੱਕਾ ਕੁੱਲ ਬਿੱਲ: ₹${shopSummary.finalTotal}`,
      "",
      confirmLink
        ? `✅ ਆਪਣੇ ਸੌਦੇ ਤੇ ਰੇਟ ਚੈੱਕ ਕਰਕੇ ਇਸ ਲਿੰਕ ਤੋਂ ਪੱਕੇ ਕਰੋ:\n${confirmLink}`
        : `✅ ਕਿਰਪਾ ਕਰਕੇ ਰਿਪਲਾਈ ਕਰਕੇ ਪੱਕਾ ਕਰੋ: "ਹਾਂ, ਸਾਰੇ ਸੌਦੇ ਸਹੀ ਹਨ" ਜਾਂ ਜੋ ਬਦਲਾਅ ਕਰਨਾ ਹੋਵੇ ਉਹ ਲਿਖ ਕੇ ਭੇਜੋ।`,
    ]
      .filter((l, i, arr) => !(l === "" && arr[i - 1] === ""))
      .join("\n");

    const targetPhone =
      mkState.customerPhone && mkState.customerPhone.length === 10
        ? mkState.customerPhone
        : null;
    return buildWhatsAppUrl(msg, targetPhone);
  }, [mkState, shopSummary, mkHydrated]);

  const handleCopyConfirmLink = async () => {
    const link = getConfirmLinkUrl(mkState);
    if (!link) {
      showToast(
        "ਲਿੰਕ ਤਿਆਰ ਕਰਨ ਲਈ ਸਾਈਟ live URL 'ਤੇ ਖੋਲ੍ਹੋ — ਅਜੇ ਤੁਸੀਂ 'ਗ੍ਰਾਹਕ ਵਾਲੀ ਪੁਸ਼ਟੀ ਸਕ੍ਰੀਨ' ਦੇਖ ਸਕਦੇ ਹੋ।",
        "info"
      );
      return;
    }
    let copied = copyTextSafely(link);
    if (!copied && typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(link);
        copied = true;
      } catch {
        copied = false;
      }
    }
    showToast(
      copied
        ? "✅ ਪੁਸ਼ਟੀ ਲਿੰਕ ਕਾਪੀ ਹੋ ਗਿਆ! ਗ੍ਰਾਹਕ ਨੂੰ WhatsApp 'ਤੇ ਭੇਜ ਸਕਦੇ ਹੋ।"
        : "ਕਾਪੀ ਨਹੀਂ ਹੋਇਆ — WhatsApp ਬਟਨ ਵਰਤੋ।",
      copied ? "success" : "error"
    );
  };

  const handleParsePaste = () => {
    const lines = pasteBox
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lines.length) {
      showToast("ਪਹਿਲਾਂ WhatsApp ਵਾਲੀ ਲਿਸਟ ਪੇਸਟ ਕਰੋ।", "error");
      return;
    }
    const parsedItems: KiranaItem[] = [];
    let counter = mkState.nextId;
    lines.forEach((raw) => {
      if (
        /ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ|ਆਰਡਰ|ਨਾਮ:|ਫ਼ੋਨ:|ਪਤਾ:|ਕਿਰਪਾ ਕਰਕੇ|ਮਹੀਨੇ ਦੀ/.test(raw)
      )
        return;
      const cleaned = raw.replace(/^(\d+[\.\)\-]\s*|[•\-\*]\s*)/, "").trim();
      if (!cleaned) return;
      const parts = cleaned.split(/\s*[-–:]\s*/);
      parsedItems.push({
        id: counter++,
        title: parts[0].trim(),
        qty: parts.slice(1).join(" - ").trim() || "1 ਪੈਕ",
        rate: 0,
        available: true,
        note: "",
      });
    });

    if (!parsedItems.length) {
