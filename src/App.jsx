import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#0a0f0a",
  bgCard: "#111811",
  bgCardAlt: "#0d1410",
  green: "#1a6b2a",
  greenBright: "#2d9e45",
  greenLight: "#4bc46a",
  greenGlow: "#3ddc5c",
  gold: "#c9a227",
  goldLight: "#e8c04a",
  goldDim: "#8a6d18",
  white: "#f0f7f1",
  gray: "#8a9e8c",
  grayDark: "#3a4a3c",
  red: "#e05555",
  orange: "#e08030",
  blue: "#3a8fbf",
};

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&family=Orbitron:wght@400;700;900&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: 'Space Grotesk', sans-serif;
    background: #0a0f0a;
    color: #f0f7f1;
    min-height: 100vh;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #0d1410; }
  ::-webkit-scrollbar-thumb { background: #1a6b2a; border-radius: 2px; }

  .app-container {
    display: flex;
    min-height: 100vh;
    background: #0a0f0a;
  }

  /* SIDEBAR */
  .sidebar {
    width: 72px;
    background: #060c06;
    border-right: 1px solid #1a2e1c;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px 0;
    gap: 8px;
    position: fixed;
    height: 100vh;
    z-index: 100;
    transition: width 0.3s ease;
  }

  .sidebar.expanded {
    width: 220px;
    align-items: flex-start;
    padding: 20px 0;
  }

  .logo-area {
    padding: 0 0 20px 0;
    border-bottom: 1px solid #1a2e1c;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 8px;
  }

  .sidebar.expanded .logo-area {
    padding: 0 16px 20px 16px;
    justify-content: flex-start;
  }

  .logo-mark {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #1a6b2a 0%, #2d9e45 50%, #c9a227 100%);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Orbitron', sans-serif;
    font-size: 14px;
    font-weight: 900;
    color: white;
    letter-spacing: -1px;
    flex-shrink: 0;
    position: relative;
    box-shadow: 0 0 20px rgba(45, 158, 69, 0.4);
  }

  .logo-text {
    display: none;
    flex-direction: column;
    margin-left: 10px;
  }

  .sidebar.expanded .logo-text { display: flex; }

  .logo-name {
    font-family: 'Orbitron', sans-serif;
    font-size: 16px;
    font-weight: 900;
    color: #f0f7f1;
    letter-spacing: 3px;
  }

  .logo-sub {
    font-size: 8px;
    color: #c9a227;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    line-height: 1.2;
    max-width: 120px;
  }

  .nav-item {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px;
    border-radius: 0;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;
    color: #4a6b4c;
    gap: 12px;
  }

  .sidebar.expanded .nav-item {
    justify-content: flex-start;
    padding: 10px 16px;
  }

  .nav-item:hover { color: #4bc46a; background: rgba(45, 158, 69, 0.08); }

  .nav-item.active {
    color: #4bc46a;
    background: rgba(45, 158, 69, 0.12);
  }

  .nav-item.active::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: linear-gradient(180deg, #2d9e45, #c9a227);
    border-radius: 0 2px 2px 0;
  }

  .nav-icon { font-size: 18px; flex-shrink: 0; width: 20px; text-align: center; }

  .nav-label {
    display: none;
    font-size: 13px;
    font-weight: 500;
    white-space: nowrap;
  }

  .sidebar.expanded .nav-label { display: block; }

  .nav-badge {
    background: #e05555;
    color: white;
    border-radius: 10px;
    padding: 1px 6px;
    font-size: 10px;
    font-weight: 700;
    margin-left: auto;
    display: none;
  }
  .sidebar.expanded .nav-badge { display: block; }

  .sidebar-bottom {
    margin-top: auto;
    width: 100%;
    border-top: 1px solid #1a2e1c;
    padding-top: 12px;
  }

  /* MAIN */
  .main-content {
    flex: 1;
    margin-left: 72px;
    transition: margin-left 0.3s;
  }

  .main-content.shifted { margin-left: 220px; }

  /* TOPBAR */
  .topbar {
    height: 60px;
    background: #060c06;
    border-bottom: 1px solid #1a2e1c;
    display: flex;
    align-items: center;
    padding: 0 24px;
    gap: 16px;
    position: sticky;
    top: 0;
    z-index: 50;
  }

  .topbar-toggle {
    width: 32px; height: 32px;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    gap: 5px; cursor: pointer;
  }

  .topbar-toggle span {
    width: 18px; height: 2px;
    background: #8a9e8c;
    border-radius: 2px;
    transition: all 0.2s;
  }
  .topbar-toggle:hover span { background: #4bc46a; }

  .page-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: 20px;
    font-weight: 700;
    color: #f0f7f1;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  .topbar-right {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .topbar-btn {
    width: 34px; height: 34px;
    border-radius: 8px;
    border: 1px solid #1a2e1c;
    background: transparent;
    color: #8a9e8c;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; font-size: 16px;
    transition: all 0.2s;
  }
  .topbar-btn:hover { border-color: #2d9e45; color: #4bc46a; background: rgba(45,158,69,0.08); }

  .topbar-btn.alert { color: #e05555; border-color: rgba(224,85,85,0.3); }

  .user-avatar {
    width: 34px; height: 34px;
    border-radius: 8px;
    background: linear-gradient(135deg, #1a6b2a, #c9a227);
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 700; cursor: pointer;
    color: white;
  }

  /* CONTENT AREA */
  .content-area {
    padding: 24px;
    max-width: 1600px;
  }

  /* CARDS */
  .stat-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
    margin-bottom: 24px;
  }

  .stat-card {
    background: #111811;
    border: 1px solid #1a2e1c;
    border-radius: 12px;
    padding: 16px 20px;
    position: relative;
    overflow: hidden;
    transition: all 0.2s;
    cursor: default;
  }

  .stat-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: var(--accent, linear-gradient(90deg, #1a6b2a, #2d9e45));
  }

  .stat-card:hover {
    border-color: #2d9e45;
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(45, 158, 69, 0.15);
  }

  .stat-label {
    font-size: 11px;
    color: #4a6b4c;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    margin-bottom: 8px;
    font-weight: 600;
  }

  .stat-value {
    font-family: 'Rajdhani', sans-serif;
    font-size: 28px;
    font-weight: 700;
    color: #f0f7f1;
    line-height: 1;
    margin-bottom: 4px;
  }

  .stat-unit {
    font-size: 12px;
    color: #8a9e8c;
  }

  .stat-change {
    font-size: 11px;
    margin-top: 8px;
    display: flex; align-items: center; gap: 4px;
  }

  .stat-change.up { color: #4bc46a; }
  .stat-change.down { color: #e05555; }
  .stat-change.warn { color: #e08030; }

  .stat-icon {
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 32px;
    opacity: 0.12;
  }

  /* SECTION HEADERS */
  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }

  .section-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: 16px;
    font-weight: 700;
    color: #f0f7f1;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .section-title::before {
    content: '';
    width: 3px; height: 16px;
    background: linear-gradient(180deg, #2d9e45, #c9a227);
    border-radius: 2px;
  }

  .btn {
    padding: 8px 16px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    border: none;
    font-family: 'Space Grotesk', sans-serif;
    text-transform: uppercase;
    letter-spacing: 1px;
    display: flex; align-items: center; gap: 6px;
  }

  .btn-primary {
    background: linear-gradient(135deg, #1a6b2a, #2d9e45);
    color: white;
    box-shadow: 0 4px 16px rgba(45, 158, 69, 0.3);
  }
  .btn-primary:hover { box-shadow: 0 6px 24px rgba(45, 158, 69, 0.5); transform: translateY(-1px); }

  .btn-gold {
    background: linear-gradient(135deg, #8a6d18, #c9a227);
    color: white;
  }
  .btn-gold:hover { box-shadow: 0 4px 16px rgba(201, 162, 39, 0.4); transform: translateY(-1px); }

  .btn-outline {
    background: transparent;
    border: 1px solid #1a2e1c;
    color: #8a9e8c;
  }
  .btn-outline:hover { border-color: #2d9e45; color: #4bc46a; }

  /* GRID LAYOUTS */
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .grid-3 { display: grid; grid-template-columns: 2fr 1fr; gap: 16px; }

  .panel {
    background: #111811;
    border: 1px solid #1a2e1c;
    border-radius: 12px;
    padding: 20px;
  }

  /* MAP PANEL */
  .map-panel {
    background: #0a120a;
    border: 1px solid #1a2e1c;
    border-radius: 12px;
    overflow: hidden;
    position: relative;
  }

  .map-area {
    height: 320px;
    background:
      radial-gradient(ellipse at 30% 40%, rgba(26, 107, 42, 0.15) 0%, transparent 50%),
      radial-gradient(ellipse at 70% 60%, rgba(45, 158, 69, 0.1) 0%, transparent 50%),
      linear-gradient(135deg, #050a05 0%, #0a150a 100%);
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .map-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(26,107,42,0.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(26,107,42,0.08) 1px, transparent 1px);
    background-size: 40px 40px;
  }

  .farm-polygon {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  .field-shape {
    position: absolute;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: 700;
    color: rgba(255,255,255,0.9);
    cursor: pointer;
    transition: all 0.2s;
    border: 2px solid transparent;
  }

  .field-shape:hover {
    transform: scale(1.05);
    border-color: #c9a227;
    z-index: 10;
    box-shadow: 0 0 20px rgba(201,162,39,0.4);
  }

  .f1 { width: 100px; height: 60px; background: rgba(45,158,69,0.5); top: 60px; left: 80px; }
  .f2 { width: 80px; height: 90px; background: rgba(75,196,106,0.45); top: 40px; left: 200px; }
  .f3 { width: 120px; height: 50px; background: rgba(45,158,69,0.35); top: 150px; left: 100px; }
  .f4 { width: 90px; height: 70px; background: rgba(201,162,39,0.4); top: 130px; left: 240px; }
  .f5 { width: 60px; height: 80px; background: rgba(224,85,85,0.35); top: 80px; left: 350px; }
  .f6 { width: 100px; height: 55px; background: rgba(45,158,69,0.4); top: 200px; left: 320px; }

  .map-controls {
    position: absolute;
    top: 12px;
    right: 12px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .map-btn {
    width: 32px; height: 32px;
    background: rgba(6, 12, 6, 0.9);
    border: 1px solid #1a2e1c;
    border-radius: 6px;
    color: #8a9e8c;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; font-size: 14px;
    transition: all 0.2s;
  }
  .map-btn:hover { color: #4bc46a; border-color: #2d9e45; }

  .map-legend {
    position: absolute;
    bottom: 12px;
    left: 12px;
    background: rgba(6, 12, 6, 0.9);
    border: 1px solid #1a2e1c;
    border-radius: 8px;
    padding: 10px 12px;
    display: flex;
    gap: 12px;
  }

  .legend-item {
    display: flex; align-items: center; gap: 6px;
    font-size: 10px; color: #8a9e8c;
  }

  .legend-dot {
    width: 10px; height: 10px;
    border-radius: 2px;
  }

  .gps-ping {
    position: absolute;
    bottom: 80px;
    right: 100px;
  }

  .gps-ring {
    width: 20px; height: 20px;
    border-radius: 50%;
    background: #4bc46a;
    position: relative;
    animation: ping 2s infinite;
  }

  .gps-ring::after {
    content: '';
    position: absolute;
    inset: -6px;
    border-radius: 50%;
    border: 2px solid #4bc46a;
    animation: ping-ring 2s infinite;
  }

  @keyframes ping {
    0%, 100% { box-shadow: 0 0 0 0 rgba(75,196,106,0.6); }
    50% { box-shadow: 0 0 0 10px rgba(75,196,106,0); }
  }

  @keyframes ping-ring {
    0% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(2); }
  }

  /* ALERT CARDS */
  .alert-list { display: flex; flex-direction: column; gap: 10px; }

  .alert-item {
    background: #0d1410;
    border: 1px solid #1a2e1c;
    border-radius: 10px;
    padding: 12px 14px;
    display: flex;
    align-items: center;
    gap: 12px;
    transition: all 0.2s;
  }

  .alert-item:hover { border-color: var(--ac); transform: translateX(2px); }

  .alert-icon-wrap {
    width: 36px; height: 36px;
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
    flex-shrink: 0;
    background: var(--bg);
  }

  .alert-body { flex: 1; min-width: 0; }
  .alert-title { font-size: 13px; font-weight: 600; color: #f0f7f1; margin-bottom: 2px; }
  .alert-sub { font-size: 11px; color: #4a6b4c; }

  .alert-level {
    font-size: 10px;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 20px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    flex-shrink: 0;
  }

  /* MONITORING TABLE */
  .table-wrap {
    overflow-x: auto;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  th {
    text-align: left;
    padding: 10px 14px;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: #4a6b4c;
    border-bottom: 1px solid #1a2e1c;
    font-weight: 600;
  }

  td {
    padding: 12px 14px;
    font-size: 13px;
    color: #c0d4c2;
    border-bottom: 1px solid rgba(26,46,28,0.5);
  }

  tr:hover td { background: rgba(26,107,42,0.06); }

  .badge {
    display: inline-flex;
    padding: 3px 8px;
    border-radius: 20px;
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .badge-green { background: rgba(75,196,106,0.15); color: #4bc46a; }
  .badge-red { background: rgba(224,85,85,0.15); color: #e05555; }
  .badge-gold { background: rgba(201,162,39,0.15); color: #c9a227; }
  .badge-blue { background: rgba(58,143,191,0.15); color: #3a8fbf; }
  .badge-orange { background: rgba(224,128,48,0.15); color: #e08030; }

  /* MINI CHART */
  .mini-bar-chart {
    display: flex;
    align-items: flex-end;
    gap: 4px;
    height: 60px;
  }

  .bar-wrap { display: flex; flex-direction: column; align-items: center; gap: 4px; flex: 1; }

  .bar {
    width: 100%;
    border-radius: 3px 3px 0 0;
    background: linear-gradient(180deg, #2d9e45, #1a6b2a);
    transition: all 0.3s;
    min-height: 4px;
    position: relative;
    overflow: hidden;
  }

  .bar::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 30%;
    background: rgba(255,255,255,0.1);
  }

  .bar-gold { background: linear-gradient(180deg, #c9a227, #8a6d18); }
  .bar-label { font-size: 9px; color: #4a6b4c; }

  /* RAIN CHART */
  .rain-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
  }

  .rain-day { font-size: 11px; color: #4a6b4c; width: 30px; }

  .rain-bar-bg {
    flex: 1;
    height: 8px;
    background: #0d1410;
    border-radius: 4px;
    overflow: hidden;
  }

  .rain-bar-fill {
    height: 100%;
    border-radius: 4px;
    background: linear-gradient(90deg, #1a6b2a, #3a8fbf);
    transition: width 1s ease;
  }

  .rain-val { font-size: 11px; color: #4bc46a; width: 40px; text-align: right; font-weight: 600; }

  /* STATUS DOT */
  .status-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    display: inline-block;
    margin-right: 6px;
  }
  .dot-green { background: #4bc46a; box-shadow: 0 0 8px #4bc46a; }
  .dot-red { background: #e05555; box-shadow: 0 0 8px #e05555; }
  .dot-gold { background: #c9a227; box-shadow: 0 0 8px #c9a227; }
  .dot-orange { background: #e08030; }

  /* PRESSURE BARS */
  .pressure-item {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
  }

  .pressure-name { font-size: 12px; color: #8a9e8c; width: 100px; }

  .pressure-bar-bg {
    flex: 1;
    height: 6px;
    background: #0d1410;
    border-radius: 3px;
    overflow: hidden;
  }

  .pressure-fill {
    height: 100%;
    border-radius: 3px;
    transition: width 1.2s ease;
  }

  .pressure-pct { font-size: 11px; color: #f0f7f1; width: 36px; text-align: right; font-weight: 600; }

  /* FLOATING TABS */
  .tab-bar {
    display: flex;
    gap: 4px;
    background: #0a120a;
    border: 1px solid #1a2e1c;
    border-radius: 10px;
    padding: 4px;
    margin-bottom: 16px;
  }

  .tab {
    padding: 7px 16px;
    border-radius: 7px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    color: #4a6b4c;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    border: none;
    background: transparent;
    font-family: 'Space Grotesk', sans-serif;
  }

  .tab.active {
    background: linear-gradient(135deg, #1a6b2a, #2d9e45);
    color: white;
    box-shadow: 0 2px 12px rgba(45, 158, 69, 0.4);
  }

  .tab:hover:not(.active) { color: #4bc46a; background: rgba(45,158,69,0.08); }

  /* PRODUCTION CHART */
  .prod-chart {
    display: flex;
    align-items: flex-end;
    gap: 2px;
    height: 80px;
    padding-bottom: 16px;
    position: relative;
  }

  .prod-chart::after {
    content: '';
    position: absolute;
    bottom: 16px;
    left: 0; right: 0;
    height: 1px;
    background: #1a2e1c;
  }

  .prod-col {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    position: relative;
  }

  .prod-bar {
    width: 100%;
    border-radius: 3px 3px 0 0;
    transition: all 0.8s;
    cursor: pointer;
  }

  .prod-bar:hover { filter: brightness(1.3); }

  .prod-label { font-size: 8px; color: #4a6b4c; position: absolute; bottom: 0; white-space: nowrap; }

  /* TECH DECORATIONS */
  .tech-corner {
    position: absolute;
    width: 12px; height: 12px;
  }

  .tc-tl { top: 0; left: 0; border-top: 2px solid #c9a227; border-left: 2px solid #c9a227; }
  .tc-tr { top: 0; right: 0; border-top: 2px solid #c9a227; border-right: 2px solid #c9a227; }
  .tc-bl { bottom: 0; left: 0; border-bottom: 2px solid #c9a227; border-left: 2px solid #c9a227; }
  .tc-br { bottom: 0; right: 0; border-bottom: 2px solid #c9a227; border-right: 2px solid #c9a227; }

  /* ACTIVE VIEW */
  .view { display: none; }
  .view.active { display: block; }

  /* Monitoring View */
  .field-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }

  .field-card {
    background: #111811;
    border: 1px solid #1a2e1c;
    border-radius: 12px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.25s;
  }

  .field-card:hover {
    border-color: #2d9e45;
    transform: translateY(-3px);
    box-shadow: 0 12px 40px rgba(45,158,69,0.18);
  }

  .field-card-img {
    height: 100px;
    position: relative;
    overflow: hidden;
  }

  .field-satellite {
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #050e05 0%, #0d2010 50%, #0a1a08 100%);
    position: relative;
  }

  .field-lines {
    position: absolute;
    inset: 0;
    background-image: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 8px,
      rgba(45,158,69,0.15) 8px,
      rgba(45,158,69,0.15) 9px
    );
  }

  .field-overlay-name {
    position: absolute;
    bottom: 8px; left: 10px;
    font-family: 'Rajdhani', sans-serif;
    font-size: 14px;
    font-weight: 700;
    color: white;
    text-shadow: 0 2px 8px rgba(0,0,0,0.8);
    letter-spacing: 1px;
  }

  .field-area-tag {
    position: absolute;
    top: 8px; right: 8px;
    background: rgba(6,12,6,0.85);
    border: 1px solid #1a2e1c;
    border-radius: 6px;
    padding: 3px 8px;
    font-size: 10px;
    color: #4bc46a;
    font-weight: 700;
  }

  .field-card-body { padding: 14px; }

  .field-meta {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-bottom: 12px;
  }

  .field-meta-item { display: flex; flex-direction: column; gap: 2px; }
  .field-meta-key { font-size: 10px; color: #4a6b4c; text-transform: uppercase; letter-spacing: 1px; }
  .field-meta-val { font-size: 13px; color: #f0f7f1; font-weight: 600; }

  .field-card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 12px;
    border-top: 1px solid #1a2e1c;
  }

  .pressure-mini { display: flex; gap: 6px; }

  .pm-dot {
    width: 24px; height: 24px;
    border-radius: 6px;
    display: flex; align-items: center; justify-content: center;
    font-size: 11px;
  }

  /* WEATHER VIEW */
  .weather-hero {
    background: linear-gradient(135deg, #060c06 0%, #0a1a0a 100%);
    border: 1px solid #1a2e1c;
    border-radius: 12px;
    padding: 24px;
    display: flex;
    align-items: center;
    gap: 32px;
    margin-bottom: 16px;
    position: relative;
    overflow: hidden;
  }

  .weather-hero::before {
    content: '';
    position: absolute;
    top: -40px; right: -40px;
    width: 200px; height: 200px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(58,143,191,0.08) 0%, transparent 70%);
  }

  .weather-temp {
    font-family: 'Orbitron', sans-serif;
    font-size: 72px;
    font-weight: 900;
    color: #f0f7f1;
    line-height: 1;
  }

  .weather-temp span { font-size: 32px; color: #8a9e8c; }

  .weather-detail { display: flex; flex-direction: column; gap: 8px; }

  .wd-item {
    display: flex; align-items: center; gap: 8px;
    font-size: 13px; color: #8a9e8c;
  }

  .wd-val { color: #f0f7f1; font-weight: 600; margin-left: auto; padding-left: 16px; }

  /* APPLICATIONS VIEW */
  .app-form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .form-field { display: flex; flex-direction: column; gap: 6px; }

  .form-label {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #4a6b4c;
    font-weight: 600;
  }

  .form-input {
    background: #0a120a;
    border: 1px solid #1a2e1c;
    border-radius: 8px;
    padding: 10px 14px;
    color: #f0f7f1;
    font-size: 13px;
    font-family: 'Space Grotesk', sans-serif;
    outline: none;
    transition: all 0.2s;
  }

  .form-input:focus { border-color: #2d9e45; box-shadow: 0 0 0 3px rgba(45,158,69,0.12); }

  /* HEATMAP */
  .heatmap-grid {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 3px;
    padding: 16px;
  }

  .hm-cell {
    aspect-ratio: 1;
    border-radius: 3px;
    cursor: pointer;
    transition: all 0.2s;
  }
  .hm-cell:hover { transform: scale(1.3); z-index: 10; }

  /* ANIMATIONS */
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .fade-in { animation: fadeInUp 0.4s ease forwards; }

  .fade-delay-1 { animation-delay: 0.05s; opacity: 0; }
  .fade-delay-2 { animation-delay: 0.1s; opacity: 0; }
  .fade-delay-3 { animation-delay: 0.15s; opacity: 0; }
  .fade-delay-4 { animation-delay: 0.2s; opacity: 0; }
  .fade-delay-5 { animation-delay: 0.25s; opacity: 0; }

  @keyframes glowPulse {
    0%, 100% { box-shadow: 0 0 12px rgba(45,158,69,0.3); }
    50% { box-shadow: 0 0 28px rgba(45,158,69,0.6); }
  }

  .glow-pulse { animation: glowPulse 3s infinite; }

  /* RESPONSIVE */
  @media (max-width: 768px) {
    .sidebar { width: 56px; }
    .main-content { margin-left: 56px; }
    .grid-2, .grid-3 { grid-template-columns: 1fr; }
    .stat-grid { grid-template-columns: repeat(2, 1fr); }
    .app-form-grid { grid-template-columns: 1fr; }
    .content-area { padding: 16px; }
    .topbar { padding: 0 16px; }
  }

  .scroll-area { overflow-y: auto; max-height: calc(100vh - 60px); }

  .prod-section { display: flex; flex-direction: column; gap: 24px; margin-bottom: 24px; }
`;

const NAV_ITEMS = [
  { icon: "⬡", label: "Dashboard", id: "dashboard" },
  { icon: "🗺", label: "Talhões", id: "talhoes" },
  { icon: "📡", label: "Monitoramento", id: "monitoramento" },
  { icon: "🌧", label: "Clima", id: "clima" },
  { icon: "🧪", label: "Aplicações", id: "aplicacoes" },
  { icon: "🌡", label: "Mapa Calor", id: "heatmap" },
  { icon: "📋", label: "Relatórios", id: "relatorios", badge: "2" },
  { icon: "⚙", label: "Configurações", id: "config" },
];

const FIELDS = [
  { name: "T-01 Norte", area: "142ha", cultura: "Soja", hibrido: "Intacta RR2", plantio: "22/10/24", estadio: "R5.3", dae: 87, status: "alerta", pragas: "alto", doencas: "médio", danin: "baixo" },
  { name: "T-02 Sul", area: "98ha", cultura: "Soja", hibrido: "M5917 IPRO", plantio: "25/10/24", estadio: "R6", dae: 84, status: "ok", pragas: "baixo", doencas: "baixo", danin: "baixo" },
  { name: "T-03 Pivô", area: "200ha", cultura: "Milho", hibrido: "DKB 177 PRO3", plantio: "18/10/24", estadio: "VT", dae: 91, status: "critico", pragas: "crítico", doencas: "médio", danin: "médio" },
  { name: "T-04 Leste", area: "75ha", cultura: "Soja", hibrido: "BMX Raio RR", plantio: "27/10/24", estadio: "R4", dae: 82, status: "ok", pragas: "baixo", doencas: "baixo", danin: "baixo" },
  { name: "T-05 Cerrado", area: "165ha", cultura: "Algodão", hibrido: "FM 975 WS", plantio: "20/11/24", estadio: "B2", dae: 54, status: "alerta", pragas: "médio", doencas: "alto", danin: "baixo" },
  { name: "T-06 Várzea", area: "88ha", cultura: "Soja", hibrido: "Boost IPRO", plantio: "30/10/24", estadio: "R3", dae: 79, status: "ok", pragas: "baixo", doencas: "baixo", danin: "médio" },
];

const ALERTS = [
  { icon: "🐛", title: "Alta pressão de Lagarta do cartucho", sub: "T-03 Pivô • 87% de infestação", level: "Crítico", levelColor: "#e05555", bg: "rgba(224,85,85,0.1)", ac: "#e05555" },
  { icon: "🍂", title: "Mancha alvo detectada", sub: "T-05 Cerrado • Severidade 3", level: "Alto", levelColor: "#e08030", bg: "rgba(224,128,48,0.1)", ac: "#e08030" },
  { icon: "💧", title: "Déficit hídrico acumulado", sub: "Fazenda Santa Helena • -28mm vs. normal", level: "Atenção", levelColor: "#c9a227", bg: "rgba(201,162,39,0.1)", ac: "#c9a227" },
  { icon: "🌿", title: "Resistência suspeita - Buva", sub: "T-01 Norte • 3ª aplicação sem controle", level: "Médio", levelColor: "#3a8fbf", bg: "rgba(58,143,191,0.1)", ac: "#3a8fbf" },
];

const APPLICATIONS = [
  { data: "05/01/25", talhao: "T-03 Pivô", produto: "Lannate BR", alvo: "Lepidópteros", dose: "300 ml/ha", calda: "100 L/ha", op: "João S." },
  { data: "02/01/25", talhao: "T-01 Norte", produto: "Elatus Ace", alvo: "Cercospora", dose: "0,75 L/ha", calda: "120 L/ha", op: "Maria L." },
  { data: "30/12/24", talhao: "T-05 Cerrado", produto: "Maxim XL", alvo: "Alternária", dose: "500 ml/ha", calda: "100 L/ha", op: "Pedro R." },
  { data: "28/12/24", talhao: "T-02 Sul", produto: "Roundup WG", alvo: "Daninhas", dose: "2 kg/ha", calda: "80 L/ha", op: "João S." },
];

function MiniBarChart({ data, color = "green" }) {
  const max = Math.max(...data.map(d => d.v));
  return (
    <div className="mini-bar-chart">
      {data.map((d, i) => (
        <div key={i} className="bar-wrap">
          <div
            className={`bar ${color === "gold" ? "bar-gold" : ""}`}
            style={{ height: `${(d.v / max) * 50}px` }}
            title={`${d.l}: ${d.v}`}
          />
          <span className="bar-label">{d.l}</span>
        </div>
      ))}
    </div>
  );
}

function PressureBar({ name, pct, color }) {
  const colors = {
    red: "linear-gradient(90deg, #8a1a1a, #e05555)",
    gold: "linear-gradient(90deg, #5a4008, #c9a227)",
    green: "linear-gradient(90deg, #0d3a18, #2d9e45)",
    blue: "linear-gradient(90deg, #0d2a3a, #3a8fbf)",
    orange: "linear-gradient(90deg, #5a2a08, #e08030)",
  };
  return (
    <div className="pressure-item">
      <span className="pressure-name">{name}</span>
      <div className="pressure-bar-bg">
        <div className="pressure-fill" style={{ width: `${pct}%`, background: colors[color] }} />
      </div>
      <span className="pressure-pct">{pct}%</span>
    </div>
  );
}

function RainRow({ day, mm, max }) {
  return (
    <div className="rain-row">
      <span className="rain-day">{day}</span>
      <div className="rain-bar-bg">
        <div className="rain-bar-fill" style={{ width: `${(mm / max) * 100}%` }} />
      </div>
      <span className="rain-val">{mm}mm</span>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    ok: ["badge-green", "Normal"],
    alerta: ["badge-gold", "Alerta"],
    critico: ["badge-red", "Crítico"],
  };
  const [cls, label] = map[status] || ["badge-blue", status];
  return <span className={`badge ${cls}`}>{label}</span>;
}

function Dashboard() {
  const prodData = [
    {l:"Jul",v:48}, {l:"Ago",v:52}, {l:"Set",v:62}, {l:"Out",v:58}, {l:"Nov",v:71}, {l:"Dez",v:68}, {l:"Jan",v:75},
  ];
  const appData = [
    {l:"S46",v:3},{l:"S47",v:5},{l:"S48",v:2},{l:"S49",v:7},{l:"S50",v:4},{l:"S51",v:6},{l:"S1",v:8},
  ];

  return (
    <div className="fade-in">
      {/* STATS */}
      <div className="stat-grid">
        {[
          { label:"Área Monitorada", value:"768", unit:"ha", change:"+12ha esta semana", dir:"up", icon:"◧", accent:"linear-gradient(90deg,#1a6b2a,#2d9e45)" },
          { label:"Talhões Ativos", value:"6", unit:"talhões", change:"3 com alertas", dir:"warn", icon:"⬡", accent:"linear-gradient(90deg,#2d9e45,#4bc46a)" },
          { label:"Chuva Acumulada", value:"284", unit:"mm / safra", change:"-42mm vs. normal", dir:"down", icon:"💧", accent:"linear-gradient(90deg,#1a4a6b,#3a8fbf)" },
          { label:"Temperatura Média", value:"29.4", unit:"°C hoje", change:"Normal para o período", dir:"up", icon:"🌡", accent:"linear-gradient(90deg,#6b3a1a,#e08030)" },
          { label:"Aplicações", value:"18", unit:"este mês", change:"+6 vs. mês anterior", dir:"up", icon:"🧪", accent:"linear-gradient(90deg,#4a1a6b,#8a3abf)" },
          { label:"Score Produtiv.", value:"87", unit:"/100 pts", change:"↑4pts vs. safra anterior", dir:"up", icon:"★", accent:"linear-gradient(90deg,#6b5a1a,#c9a227)" },
        ].map((s, i) => (
          <div key={i} className={`stat-card fade-in fade-delay-${i+1}`} style={{"--accent": s.accent}}>
            <div className="tech-corner tc-tl" />
            <div className="tech-corner tc-br" />
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value} <span className="stat-unit">{s.unit}</span></div>
            <div className={`stat-change ${s.dir}`}>
              {s.dir === "up" ? "▲" : s.dir === "down" ? "▼" : "⚠"} {s.change}
            </div>
            <div className="stat-icon">{s.icon}</div>
          </div>
        ))}
      </div>

      {/* MAP + ALERTS */}
      <div className="grid-3" style={{marginBottom: 24}}>
        <div>
          <div className="section-header">
            <span className="section-title">Mapa da Fazenda</span>
            <div style={{display:"flex",gap:8}}>
              <button className="btn btn-outline">🛰 Satélite</button>
              <button className="btn btn-primary">+ Talhão</button>
            </div>
          </div>
          <div className="map-panel">
            <div className="map-area">
              <div className="map-grid" />
              <div style={{position:"relative",width:480,height:260}}>
                {[
                  {cls:"f1",label:"T-01"},
                  {cls:"f2",label:"T-02"},
                  {cls:"f3",label:"T-03"},
                  {cls:"f4",label:"T-04"},
                  {cls:"f5",label:"T-05"},
                  {cls:"f6",label:"T-06"},
                ].map(f => (
                  <div key={f.cls} className={`field-shape ${f.cls}`}>{f.label}</div>
                ))}
                <div className="gps-ping">
                  <div className="gps-ring" />
                </div>
              </div>
              <div className="map-controls">
                {["＋","－","⊕","🛰"].map((c,i) => <div key={i} className="map-btn">{c}</div>)}
              </div>
              <div className="map-legend">
                {[["#2d9e45","Normal"],["#c9a227","Alerta"],["#e05555","Crítico"],["#3a8fbf","Irrigado"]].map(([c,l]) => (
                  <div key={l} className="legend-item">
                    <div className="legend-dot" style={{background:c}} />
                    {l}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="section-header">
            <span className="section-title">Alertas Ativos</span>
            <span className="badge badge-red">4</span>
          </div>
          <div className="alert-list">
            {ALERTS.map((a, i) => (
              <div key={i} className="alert-item" style={{"--ac": a.ac}}>
                <div className="alert-icon-wrap" style={{"--bg": a.bg}}>{a.icon}</div>
                <div className="alert-body">
                  <div className="alert-title">{a.title}</div>
                  <div className="alert-sub">{a.sub}</div>
                </div>
                <span className="alert-level badge" style={{background: `${a.levelColor}22`, color: a.levelColor}}>
                  {a.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CHARTS ROW */}
      <div className="grid-2" style={{marginBottom: 24}}>
        <div className="panel">
          <div className="section-header">
            <span className="section-title">Produtividade Estimada</span>
            <button className="btn btn-outline">Ver tudo</button>
          </div>
          <div style={{marginBottom: 8}}>
            <MiniBarChart data={prodData} />
          </div>
          <div style={{display:"flex", gap:16, marginTop:8}}>
            {[["Meta","90 sc/ha","#c9a227"],["Atual","75 sc/ha","#4bc46a"],["Histórico","68 sc/ha","#3a8fbf"]].map(([l,v,c]) => (
              <div key={l} style={{display:"flex",flexDirection:"column",gap:2}}>
                <span style={{fontSize:10,color:"#4a6b4c",textTransform:"uppercase",letterSpacing:1}}>{l}</span>
                <span style={{fontSize:16,fontFamily:"Rajdhani",fontWeight:700,color:c}}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="section-header">
            <span className="section-title">Aplicações por Semana</span>
          </div>
          <MiniBarChart data={appData} color="gold" />
          <div style={{display:"flex",gap:16,marginTop:8}}>
            {[["Fungicidas","8","#4bc46a"],["Inseticidas","11","#e08030"],["Herbicidas","5","#3a8fbf"]].map(([l,v,c]) => (
              <div key={l} style={{display:"flex",alignItems:"center",gap:6}}>
                <div style={{width:8,height:8,borderRadius:2,background:c}} />
                <span style={{fontSize:11,color:"#8a9e8c"}}>{l}: <strong style={{color:"#f0f7f1"}}>{v}</strong></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MONITORING TABLE */}
      <div className="section-header">
        <span className="section-title">Últimos Monitoramentos</span>
        <button className="btn btn-primary">📡 Novo Monitoramento</button>
      </div>
      <div className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Talhão</th>
                <th>Cultura / Híbrido</th>
                <th>Estádio</th>
                <th>DAE</th>
                <th>Pragas</th>
                <th>Doenças</th>
                <th>Status</th>
                <th>Ação</th>
              </tr>
            </thead>
            <tbody>
              {FIELDS.map((f, i) => (
                <tr key={i}>
                  <td><strong style={{color:"#f0f7f1"}}>{f.name}</strong><br/><span style={{fontSize:11,color:"#4a6b4c"}}>{f.area}</span></td>
                  <td>{f.cultura}<br/><span style={{fontSize:11,color:"#4a6b4c"}}>{f.hibrido}</span></td>
                  <td><span className="badge badge-blue">{f.estadio}</span></td>
                  <td style={{fontFamily:"Rajdhani",fontSize:16,fontWeight:700}}>{f.dae}</td>
                  <td>
                    <span className={`badge ${f.pragas==="baixo"?"badge-green":f.pragas==="médio"?"badge-gold":f.pragas==="alto"?"badge-orange":"badge-red"}`}>
                      {f.pragas}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${f.doencas==="baixo"?"badge-green":f.doencas==="médio"?"badge-gold":"badge-red"}`}>
                      {f.doencas}
                    </span>
                  </td>
                  <td><StatusBadge status={f.status} /></td>
                  <td>
                    <button className="btn btn-outline" style={{padding:"4px 10px",fontSize:11}}>📋 Relatório</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Talhoes() {
  return (
    <div className="fade-in">
      <div className="section-header" style={{marginBottom:20}}>
        <span className="section-title">Talhões Cadastrados</span>
        <div style={{display:"flex",gap:8}}>
          <button className="btn btn-outline">⬇ Importar KML</button>
          <button className="btn btn-gold">📐 Desenhar no Mapa</button>
          <button className="btn btn-primary">+ Novo Talhão</button>
        </div>
      </div>

      <div className="tab-bar" style={{width:"fit-content",marginBottom:20}}>
        {["Todos","Soja","Milho","Algodão"].map((t,i) => (
          <button key={t} className={`tab ${i===0?"active":""}`}>{t}</button>
        ))}
      </div>

      <div className="field-cards">
        {FIELDS.map((f, i) => (
          <div key={i} className="field-card">
            <div className="field-card-img">
              <div className="field-satellite">
                <div className="field-lines" />
                <div className="field-overlay-name">{f.name}</div>
                <div className="field-area-tag">{f.area}</div>
              </div>
            </div>
            <div className="field-card-body">
              <div className="field-meta">
                <div className="field-meta-item">
                  <span className="field-meta-key">Cultura</span>
                  <span className="field-meta-val">{f.cultura}</span>
                </div>
                <div className="field-meta-item">
                  <span className="field-meta-key">Híbrido</span>
                  <span className="field-meta-val" style={{fontSize:11}}>{f.hibrido}</span>
                </div>
                <div className="field-meta-item">
                  <span className="field-meta-key">Plantio</span>
                  <span className="field-meta-val">{f.plantio}</span>
                </div>
                <div className="field-meta-item">
                  <span className="field-meta-key">Estádio</span>
                  <span className="field-meta-val"><span className="badge badge-blue">{f.estadio}</span></span>
                </div>
              </div>
              <div className="field-card-footer">
                <StatusBadge status={f.status} />
                <div className="pressure-mini">
                  {[["🐛",f.pragas],["🍂",f.doencas],["🌿",f.danin]].map(([icon,level],j) => (
                    <div key={j} className="pm-dot" style={{
                      background: level==="baixo"?"rgba(75,196,106,0.15)":level==="médio"?"rgba(201,162,39,0.15)":level==="alto"?"rgba(224,128,48,0.15)":"rgba(224,85,85,0.2)"
                    }} title={icon}>
                      {icon}
                    </div>
                  ))}
                </div>
                <button className="btn btn-outline" style={{padding:"4px 10px",fontSize:11}}>Ver →</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Monitoramento() {
  return (
    <div className="fade-in">
      <div className="section-header">
        <span className="section-title">Pressão Fitossanitária</span>
        <button className="btn btn-primary">📍 Iniciar Monitoramento</button>
      </div>

      <div className="grid-2" style={{marginBottom:24}}>
        <div className="panel">
          <div className="section-header"><span className="section-title" style={{fontSize:14}}>T-03 Pivô — Milho</span></div>
          <div style={{marginBottom:20}}>
            <div style={{fontSize:11,color:"#4a6b4c",marginBottom:12,textTransform:"uppercase",letterSpacing:1}}>Pragas</div>
            <PressureBar name="L. cartucho" pct={87} color="red" />
            <PressureBar name="Cigarrinha" pct={43} color="orange" />
            <PressureBar name="Percevejo" pct={22} color="gold" />
          </div>
          <div>
            <div style={{fontSize:11,color:"#4a6b4c",marginBottom:12,textTransform:"uppercase",letterSpacing:1}}>Doenças</div>
            <PressureBar name="Cercospora" pct={58} color="gold" />
            <PressureBar name="Ferrugem" pct={31} color="orange" />
            <PressureBar name="Helmintospo." pct={15} color="green" />
          </div>
        </div>

        <div className="panel">
          <div className="section-header"><span className="section-title" style={{fontSize:14}}>T-01 Norte — Soja</span></div>
          <div style={{marginBottom:20}}>
            <div style={{fontSize:11,color:"#4a6b4c",marginBottom:12,textTransform:"uppercase",letterSpacing:1}}>Pragas</div>
            <PressureBar name="Percevejo" pct={68} color="orange" />
            <PressureBar name="L. falsamedid." pct={34} color="gold" />
            <PressureBar name="Mosca branca" pct={12} color="green" />
          </div>
          <div>
            <div style={{fontSize:11,color:"#4a6b4c",marginBottom:12,textTransform:"uppercase",letterSpacing:1}}>Doenças</div>
            <PressureBar name="Ferrugem asiát." pct={28} color="gold" />
            <PressureBar name="Mancha alvo" pct={45} color="orange" />
            <PressureBar name="Antracnose" pct={9} color="green" />
          </div>
        </div>
      </div>

      <div className="section-header">
        <span className="section-title">Histórico de Pontos</span>
      </div>
      <div className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Data</th>
                <th>Técnico</th>
                <th>Talhão</th>
                <th>Estádio</th>
                <th>Fotos</th>
                <th>Nível Infestação</th>
                <th>Recomendação</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["07/01/25","Eng. Carlos M.","T-03 Pivô","VT","3 fotos","Crítico","Aplicação imediata Lannate"],
                ["06/01/25","Tec. Ana P.","T-05 Cerrado","B2","2 fotos","Alto","Monitorar + Fungicida"],
                ["05/01/25","Eng. Carlos M.","T-01 Norte","R5.3","5 fotos","Médio","Avaliar em 5 dias"],
                ["04/01/25","Tec. Ana P.","T-02 Sul","R6","1 foto","Baixo","Sem necessidade de interv."],
              ].map(([dt,tec,talhao,est,fotos,nivel,rec], i) => (
                <tr key={i}>
                  <td>{dt}</td>
                  <td><strong style={{color:"#f0f7f1"}}>{tec}</strong></td>
                  <td>{talhao}</td>
                  <td><span className="badge badge-blue">{est}</span></td>
                  <td style={{color:"#4a6b4c"}}>{fotos}</td>
                  <td>
                    <span className={`badge ${nivel==="Baixo"?"badge-green":nivel==="Médio"?"badge-gold":nivel==="Alto"?"badge-orange":"badge-red"}`}>{nivel}</span>
                  </td>
                  <td style={{fontSize:12,color:"#8a9e8c"}}>{rec}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Clima() {
  const rainData = [
    {day:"Seg",mm:18},{day:"Ter",mm:0},{day:"Qua",mm:32},{day:"Qui",mm:12},{day:"Sex",mm:5},
    {day:"Sáb",mm:0},{day:"Dom",mm:8},
  ];
  const max = 32;

  return (
    <div className="fade-in">
      <div className="weather-hero">
        <div>
          <div style={{fontSize:11,color:"#4a6b4c",textTransform:"uppercase",letterSpacing:2,marginBottom:4}}>Fazenda Santa Helena</div>
          <div className="weather-temp">29<span>.4°C</span></div>
          <div style={{fontSize:13,color:"#8a9e8c",marginTop:4}}>☀ Parcialmente nublado • Mato Grosso</div>
        </div>
        <div style={{width:1,height:80,background:"#1a2e1c"}} />
        <div className="weather-detail">
          {[
            ["💧","Umidade rel.","68%"],
            ["💨","Vento","14 km/h NE"],
            ["☁","Nebulosidade","35%"],
            ["👁","Visibilidade","10 km"],
          ].map(([i,l,v]) => (
            <div key={l} className="wd-item">
              <span>{i}</span>
              <span>{l}</span>
              <span className="wd-val">{v}</span>
            </div>
          ))}
        </div>
        <div style={{width:1,height:80,background:"#1a2e1c"}} />
        <div>
          <div style={{fontSize:11,color:"#4a6b4c",marginBottom:8,textTransform:"uppercase",letterSpacing:1}}>Chuva Acumulada</div>
          {[
            ["Hoje","8 mm"],["7 dias","75 mm"],["30 dias","187 mm"],["Safra","284 mm"],
          ].map(([p,v]) => (
            <div key={p} style={{display:"flex",justifyContent:"space-between",gap:24,marginBottom:4}}>
              <span style={{fontSize:12,color:"#4a6b4c"}}>{p}</span>
              <span style={{fontSize:13,fontWeight:700,color:"#3a8fbf",fontFamily:"Rajdhani"}}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid-2">
        <div className="panel">
          <div className="section-header">
            <span className="section-title">Pluviômetro — 7 dias</span>
            <button className="btn btn-outline">+ Registro</button>
          </div>
          {rainData.map((r, i) => (
            <RainRow key={i} day={r.day} mm={r.mm} max={max} />
          ))}
          <div style={{marginTop:16,paddingTop:16,borderTop:"1px solid #1a2e1c",display:"flex",justifyContent:"space-between"}}>
            <span style={{fontSize:12,color:"#4a6b4c"}}>Total 7 dias</span>
            <span style={{fontSize:16,fontFamily:"Rajdhani",fontWeight:700,color:"#3a8fbf"}}>75 mm</span>
          </div>
        </div>

        <div className="panel">
          <div className="section-header">
            <span className="section-title">Previsão 5 dias</span>
          </div>
          {[
            {d:"Qua 08/01",t:"31/22°C",r:"0mm",ico:"☀"},
            {d:"Qui 09/01",t:"29/21°C",r:"8mm",ico:"⛅"},
            {d:"Sex 10/01",t:"27/20°C",r:"25mm",ico:"🌧"},
            {d:"Sáb 11/01",t:"24/19°C",r:"40mm",ico:"⛈"},
            {d:"Dom 12/01",t:"26/20°C",r:"15mm",ico:"🌦"},
          ].map((f,i) => (
            <div key={i} style={{
              display:"flex",alignItems:"center",gap:12,
              padding:"12px 0",borderBottom:"1px solid rgba(26,46,28,0.4)"
            }}>
              <span style={{fontSize:22}}>{f.ico}</span>
              <span style={{fontSize:13,color:"#8a9e8c",flex:1}}>{f.d}</span>
              <span style={{fontSize:13,fontWeight:600,color:"#f0f7f1"}}>{f.t}</span>
              <span style={{fontSize:13,color:"#3a8fbf",fontWeight:700,width:42,textAlign:"right"}}>{f.r}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Aplicacoes() {
  return (
    <div className="fade-in">
      <div className="section-header">
        <span className="section-title">Controle de Aplicações</span>
        <button className="btn btn-primary">+ Nova Aplicação</button>
      </div>

      <div className="panel" style={{marginBottom:24}}>
        <div className="section-header" style={{marginBottom:16}}>
          <span className="section-title" style={{fontSize:14}}>Registrar Aplicação</span>
        </div>
        <div className="app-form-grid">
          {[
            ["Data","date"],["Talhão","select"],["Produto","text"],["Princípio Ativo","text"],
            ["Dose (L ou kg/ha)","text"],["Volume de Calda (L/ha)","text"],["Alvo","text"],["Operador","text"],
          ].map(([lbl, type]) => (
            <div key={lbl} className="form-field">
              <label className="form-label">{lbl}</label>
              {type === "select" ? (
                <select className="form-input">
                  {FIELDS.map(f => <option key={f.name}>{f.name}</option>)}
                </select>
              ) : (
                <input type={type} className="form-input" placeholder={lbl} />
              )}
            </div>
          ))}
        </div>
        <div style={{display:"flex",justifyContent:"flex-end",gap:8,marginTop:16}}>
          <button className="btn btn-outline">Cancelar</button>
          <button className="btn btn-primary">💾 Salvar Aplicação</button>
        </div>
      </div>

      <div className="section-header">
        <span className="section-title">Histórico</span>
        <button className="btn btn-gold">📥 Exportar Excel</button>
      </div>
      <div className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Data</th>
                <th>Talhão</th>
                <th>Produto</th>
                <th>Alvo</th>
                <th>Dose</th>
                <th>Calda</th>
                <th>Operador</th>
                <th>Ação</th>
              </tr>
            </thead>
            <tbody>
              {APPLICATIONS.map((a, i) => (
                <tr key={i}>
                  <td>{a.data}</td>
                  <td><strong style={{color:"#f0f7f1"}}>{a.talhao}</strong></td>
                  <td>{a.produto}</td>
                  <td><span className="badge badge-blue">{a.alvo}</span></td>
                  <td style={{fontWeight:600}}>{a.dose}</td>
                  <td style={{color:"#4a6b4c"}}>{a.calda}</td>
                  <td style={{color:"#8a9e8c"}}>{a.op}</td>
                  <td>
                    <button className="btn btn-outline" style={{padding:"3px 8px",fontSize:10}}>📋 PDF</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Heatmap() {
  const generateGrid = (rows, cols) => {
    return Array.from({length: rows * cols}, (_, i) => {
      const v = Math.random();
      return {
        bg: v > 0.8 ? "rgba(224,85,85,0.8)" :
            v > 0.6 ? "rgba(224,128,48,0.7)" :
            v > 0.4 ? "rgba(201,162,39,0.6)" :
            v > 0.2 ? "rgba(45,158,69,0.5)" :
            "rgba(26,107,42,0.3)",
        v: (v * 100).toFixed(0)
      };
    });
  };
  const cells = generateGrid(6, 12);

  return (
    <div className="fade-in">
      <div className="section-header">
        <span className="section-title">Mapa de Calor — Infestação</span>
        <div style={{display:"flex",gap:8}}>
          <div className="tab-bar" style={{margin:0}}>
            {["Pragas","Doenças","Daninhas","Produtiv."].map((t,i) => (
              <button key={t} className={`tab ${i===0?"active":""}`}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid-2" style={{marginBottom:24}}>
        <div className="map-panel" style={{position:"relative",padding:0}}>
          <div style={{padding:"12px 16px",borderBottom:"1px solid #1a2e1c",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{fontSize:13,fontWeight:600,color:"#f0f7f1"}}>T-03 Pivô — Milho</span>
            <span className="badge badge-red">Crítico</span>
          </div>
          <div className="heatmap-grid">
            {cells.map((c, i) => (
              <div key={i} className="hm-cell" style={{background:c.bg}} title={`${c.v}%`} />
            ))}
          </div>
          <div style={{padding:"0 16px 12px",display:"flex",gap:8,alignItems:"center"}}>
            {[["rgba(26,107,42,0.5)","0-20%"],["rgba(45,158,69,0.5)","21-40%"],["rgba(201,162,39,0.6)","41-60%"],["rgba(224,128,48,0.7)","61-80%"],["rgba(224,85,85,0.8)",">80%"]].map(([c,l]) => (
              <div key={l} style={{display:"flex",alignItems:"center",gap:4}}>
                <div style={{width:12,height:12,borderRadius:2,background:c}} />
                <span style={{fontSize:10,color:"#4a6b4c"}}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="section-header"><span className="section-title" style={{fontSize:14}}>Análise de Zonas</span></div>
          {[
            {z:"Zona A (NE)",inf:"87%",area:"18ha",rec:"Aplicação imediata",sev:"red"},
            {z:"Zona B (Centro)",inf:"63%",area:"45ha",rec:"Aplicar em 48h",sev:"orange"},
            {z:"Zona C (SE)",inf:"41%",area:"32ha",rec:"Monitorar 5 dias",sev:"gold"},
            {z:"Zona D (Sul)",inf:"22%",area:"60ha",rec:"Nível econômico OK",sev:"green"},
            {z:"Zona E (Oeste)",inf:"14%",area:"45ha",rec:"Sem intervenção",sev:"green"},
          ].map((z,i) => (
            <div key={i} style={{
              display:"flex",alignItems:"center",gap:12,
              padding:"10px 0", borderBottom:"1px solid rgba(26,46,28,0.4)"
            }}>
              <div style={{
                width:8, height: 8, borderRadius: 2, flexShrink:0,
                background: z.sev==="red"?"#e05555":z.sev==="orange"?"#e08030":z.sev==="gold"?"#c9a227":"#4bc46a"
              }} />
              <div style={{flex:1}}>
                <div style={{fontSize:13,color:"#f0f7f1",fontWeight:600}}>{z.z}</div>
                <div style={{fontSize:11,color:"#4a6b4c"}}>{z.area} • {z.rec}</div>
              </div>
              <span style={{
                fontFamily:"Rajdhani",fontSize:18,fontWeight:700,
                color: z.sev==="red"?"#e05555":z.sev==="orange"?"#e08030":z.sev==="gold"?"#c9a227":"#4bc46a"
              }}>{z.inf}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Relatorios() {
  return (
    <div className="fade-in">
      <div className="section-header">
        <span className="section-title">Relatórios Técnicos</span>
        <button className="btn btn-primary">📋 Gerar Relatório</button>
      </div>

      <div className="field-cards" style={{gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))"}}>
        {[
          {title:"Monitoramento T-03 Pivô",tipo:"Fitossanitário",data:"07/01/2025",tec:"Eng. Carlos M.",status:"Pronto",badge:"badge-green"},
          {title:"Aplicação — Fungicida Geral",tipo:"Aplicação",data:"02/01/2025",tec:"Tec. Ana P.",status:"Pronto",badge:"badge-green"},
          {title:"Pluviometria Dezembro/24",tipo:"Climático",data:"31/12/2024",tec:"Sistema",status:"Gerado",badge:"badge-blue"},
          {title:"Resumo Safra 2024/25",tipo:"Gerencial",data:"01/01/2025",tec:"Admin",status:"Rascunho",badge:"badge-gold"},
        ].map((r,i) => (
          <div key={i} className="panel" style={{position:"relative",overflow:"hidden",cursor:"pointer",transition:"all 0.25s"}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor="#2d9e45";e.currentTarget.style.transform="translateY(-3px)"}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor="#1a2e1c";e.currentTarget.style.transform="translateY(0)"}}>
            <div className="tech-corner tc-tl" />
            <div className="tech-corner tc-br" />
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
              <div style={{
                width:44,height:44,borderRadius:10,
                background:"linear-gradient(135deg,#1a6b2a,#2d9e45)",
                display:"flex",alignItems:"center",justifyContent:"center",
                fontSize:20
              }}>📋</div>
              <div>
                <div style={{fontSize:14,fontWeight:700,color:"#f0f7f1"}}>{r.title}</div>
                <div style={{fontSize:11,color:"#4a6b4c"}}>{r.tipo}</div>
              </div>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#8a9e8c",marginBottom:12}}>
              <span>📅 {r.data}</span>
              <span>👤 {r.tec}</span>
            </div>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <span className={`badge ${r.badge}`}>{r.status}</span>
              <div style={{marginLeft:"auto",display:"flex",gap:6}}>
                <button className="btn btn-outline" style={{padding:"4px 10px",fontSize:11}}>👁 Ver</button>
                <button className="btn btn-gold" style={{padding:"4px 10px",fontSize:11}}>⬇ PDF</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DLPApp() {
  const [active, setActive] = useState("dashboard");
  const [sidebarExpanded, setSidebarExpanded] = useState(false);

  const VIEWS = {
    dashboard: <Dashboard />,
    talhoes: <Talhoes />,
    monitoramento: <Monitoramento />,
    clima: <Clima />,
    aplicacoes: <Aplicacoes />,
    heatmap: <Heatmap />,
    relatorios: <Relatorios />,
    config: <div className="fade-in panel"><div style={{padding:32,textAlign:"center",color:"#4a6b4c"}}>⚙ Configurações em desenvolvimento</div></div>,
  };

  const pageNames = {
    dashboard:"Dashboard",talhoes:"Talhões",monitoramento:"Monitoramento",
    clima:"Clima & Pluviômetro",aplicacoes:"Controle de Aplicações",
    heatmap:"Mapa de Calor",relatorios:"Relatórios",config:"Configurações"
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app-container">
        {/* SIDEBAR */}
        <nav className={`sidebar ${sidebarExpanded ? "expanded" : ""}`}>
          <div className="logo-area">
            <div className="logo-mark">DLP</div>
            <div className="logo-text">
              <div className="logo-name">DLP</div>
              <div className="logo-sub">Desafiando os Limites da Produtividade</div>
            </div>
          </div>

          {NAV_ITEMS.map(item => (
            <div
              key={item.id}
              className={`nav-item ${active === item.id ? "active" : ""}`}
              onClick={() => setActive(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </div>
          ))}

          <div className="sidebar-bottom">
            <div className="nav-item" style={{color:"#3a8fbf"}}>
              <span className="nav-icon">📶</span>
              <span className="nav-label" style={{fontSize:11,color:"#3a8fbf"}}>Online · Sync ✓</span>
            </div>
            <div className="nav-item">
              <span className="nav-icon">👤</span>
              <span className="nav-label" style={{fontSize:12}}>Eng. Carlos M.</span>
            </div>
          </div>
        </nav>

        {/* MAIN */}
        <div className={`main-content ${sidebarExpanded ? "shifted" : ""}`}>
          {/* TOPBAR */}
          <div className="topbar">
            <div className="topbar-toggle" onClick={() => setSidebarExpanded(v => !v)}>
              <span /><span /><span />
            </div>
            <span className="page-title">{pageNames[active]}</span>
            <span style={{fontSize:11,color:"#4a6b4c",marginLeft:8}}>Fazenda Santa Helena</span>
            <div className="topbar-right">
              <button className="topbar-btn alert" title="4 alertas ativos">🔔</button>
              <button className="topbar-btn" title="Pesquisar">🔍</button>
              <button className="topbar-btn" title="Modo escuro">🌙</button>
              <div className="user-avatar" title="Perfil">CM</div>
            </div>
          </div>

          {/* PAGE CONTENT */}
          <div className="content-area scroll-area">
            {VIEWS[active]}
          </div>
        </div>
      </div>
    </>
  );
}
