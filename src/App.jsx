import { useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

// ─── FIREBASE CONFIG ────────────────────────────────────────────────────────
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ─── SVG ICONS ──────────────────────────────────────────────────────────────
const Icon = {
  Cart: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </svg>
  ),
  Package: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m7.5 4.27 9 5.15" />
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
  ),
  ChartBar: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" /><line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  ),
  Settings: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  Search: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  Plus: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Minus: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Trash: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </svg>
  ),
  Edit: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  ),
  X: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Cash: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="2" y1="12" x2="22" y2="12" /><rect width="20" height="16" x="2" y="4" rx="2" />
    </svg>
  ),
  Tag: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" /><path d="M7 7h.01" />
    </svg>
  ),
  AlertCircle: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
  TrendUp: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />
    </svg>
  ),
  Discount: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="5" x2="5" y2="19" /><circle cx="6.5" cy="6.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" />
    </svg>
  ),
};

// ─── HELPERS ────────────────────────────────────────────────────────────────
const peso = (n) =>
  "₱" + Number(n).toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const CATEGORIES = ["All", "Beverages", "Snacks", "Dairy", "Canned Goods", "Personal Care", "Household", "Others"];

// ─── GLOBAL CSS AUTO-INJECTION ──────────────────────────────────────────────
if (typeof document !== "undefined") {
  const styleTag = document.createElement("style");
  styleTag.innerHTML = `
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body, html { width: 100%; height: 100%; overflow: hidden; background: #F4F5F7; }
    #root { width: 100%; height: 100%; display: flex; }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: #94A3B8; }
  `;
  document.head.appendChild(styleTag);
}

// ─── STYLES (PURE VISUAL DEFINITIONS) ───────────────────────────────────────
const styles = {
  app: {
    display: "flex", height: "100vh", width: "100vw", overflow: "hidden",
    fontFamily: "'Inter', -apple-system, sans-serif", background: "#F4F5F7", color: "#1F2937",
  },
  sidebar: {
    width: 260, background: "#0F172A", display: "flex", flexDirection: "column", flexShrink: 0,
    boxShadow: "2px 0 12px rgba(0,0,0,0.05)", zIndex: 10, height: "100%",
  },
  sidebarLogo: {
    padding: "24px 20px", borderBottom: "1px solid #1E293B",
  },
  logoText: {
    fontSize: 20, fontWeight: 800, color: "#F8FAFC", letterSpacing: "-0.5px",
  },
  logoSub: { fontSize: 12, color: "#94A3B8", marginTop: 4, fontWeight: 500 },
  sidebarNav: { padding: "16px 12px", flex: 1 },
  navItem: (active) => ({
    display: "flex", alignItems: "center", gap: 12, padding: "12px 14px",
    borderRadius: 8, cursor: "pointer", marginBottom: 4,
    background: active ? "#1E293B" : "transparent",
    color: active ? "#38BDF8" : "#94A3B8",
    fontSize: 14, fontWeight: active ? 600 : 500,
    transition: "all 0.2s ease",
  }),
  main: { flex: 1, display: "flex", overflow: "hidden", background: "#F8FAFC", height: "100%" },

  // POS Viewports
  posLeft: {
    flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", height: "100%",
  },
  posSearch: {
    padding: "20px 24px", background: "#fff", display: "flex", gap: 12, alignItems: "center",
    borderBottom: "1px solid #E2E8F0", flexShrink: 0,
  },
  searchInput: {
    width: "100%", padding: "11px 14px 11px 40px", border: "1px solid #CBD5E1",
    borderRadius: 8, fontSize: 14, outline: "none", background: "#F8FAFC",
    transition: "all 0.2s", color: "#1E293B",
  },
  searchWrap: { position: "relative", flex: 1 },
  searchIcon: {
    position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
    color: "#64748B", pointerEvents: "none", display: "flex", alignItems: "center",
  },
  catBar: {
    display: "flex", gap: 8, padding: "12px 24px",
    borderBottom: "1px solid #E2E8F0", background: "#fff", overflowX: "auto", flexShrink: 0,
  },
  catBtn: (active) => ({
    padding: "6px 16px", borderRadius: 20, fontSize: 13, fontWeight: 600,
    border: "1px solid", borderColor: active ? "#0284C7" : "#E2E8F0",
    background: active ? "#F0F9FF" : "#fff",
    color: active ? "#0284C7" : "#64748B", cursor: "pointer",
    whiteSpace: "nowrap", transition: "all 0.2s ease",
  }),
  productGrid: {
    flex: 1, overflowY: "auto", padding: 24,
    display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: 16, alignContent: "start",
  },
  productCard: (lowStock) => ({
    background: "#fff", border: "1px solid", borderColor: lowStock ? "#FECACA" : "#E2E8F0",
    borderRadius: 12, padding: "16px", cursor: "pointer",
    transition: "all 0.2s ease", position: "relative",
    boxShadow: "0 1px 3px rgba(0,0,0,0.02)", display: "flex", flexDirection: "column", justifyContent: "space-between",
  }),
  productName: { fontSize: 14, fontWeight: 600, color: "#0F172A", marginBottom: 4, lineHeight: 1.4 },
  productCategory: { fontSize: 11, color: "#64748B", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.5px" },
  productPrice: { fontSize: 16, fontWeight: 700, color: "#0284C7", marginTop: 8 },
  productStock: (low) => ({ fontSize: 12, color: low ? "#EF4444" : "#64748B", marginTop: 6, fontWeight: 500 }),
  lowBadge: (out) => ({
    position: "absolute", top: 12, right: 12,
    background: out ? "#F1F5F9" : "#FEE2E2", color: out ? "#64748B" : "#EF4444",
    fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 6,
  }),

  // Cart
  cartPanel: {
    width: 400, background: "#fff", display: "flex", flexDirection: "column",
    borderLeft: "1px solid #E2E8F0", boxShadow: "-2px 0 12px rgba(0,0,0,0.02)", height: "100%", flexShrink: 0,
  },
  cartHeader: {
    padding: "20px 24px", borderBottom: "1px solid #E2E8F0",
    display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0,
  },
  cartTitle: { fontSize: 16, fontWeight: 700, color: "#0F172A", display: "flex", alignItems: "center", gap: 8 },
  cartItems: { flex: 1, overflowY: "auto", padding: "12px 24px" },
  cartEmpty: {
    flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", color: "#94A3B8", gap: 12, padding: 40,
  },
  cartItem: {
    display: "flex", alignItems: "center", gap: 12, padding: "14px 0",
    borderBottom: "1px solid #F1F5F9",
  },
  cartItemName: { fontSize: 14, fontWeight: 600, color: "#0F172A" },
  cartItemPrice: { fontSize: 12, color: "#64748B", marginTop: 2 },
  qtyBtn: {
    width: 28, height: 28, border: "1px solid #CBD5E1", borderRadius: 6,
    background: "#fff", cursor: "pointer", display: "flex",
    alignItems: "center", justifyContent: "center", color: "#334155",
    transition: "all 0.15s",
  },
  qtyNum: { fontSize: 14, fontWeight: 600, width: 28, textAlign: "center", color: "#0F172A" },
  cartFooter: {
    padding: "20px 24px", borderTop: "1px solid #E2E8F0", background: "#F8FAFC", flexShrink: 0,
  },
  subtotalRow: {
    display: "flex", justifyContent: "space-between", fontSize: 14,
    color: "#64748B", marginBottom: 8, fontWeight: 500,
  },
  totalRow: {
    display: "flex", justifyContent: "space-between",
    fontSize: 20, fontWeight: 800, color: "#0F172A",
    margin: "14px 0", padding: "4px 0",
  },
  discountRow: {
    display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 12,
  },
  discountInput: {
    width: 90, padding: "6px 10px", border: "1px solid #CBD5E1",
    borderRadius: 6, fontSize: 13, outline: "none", textAlign: "right",
    fontWeight: 600, color: "#0F172A",
  },
  payBtn: {
    width: "100%", padding: "14px", background: "#0284C7",
    color: "#fff", border: "none", borderRadius: 8, fontSize: 15,
    fontWeight: 700, cursor: "pointer", display: "flex",
    alignItems: "center", justifyContent: "center", gap: 8,
    transition: "background 0.2s",
  },
  clearBtn: {
    background: "none", border: "1px solid #E2E8F0", borderRadius: 6,
    padding: "6px 12px", fontSize: 12, color: "#64748B", cursor: "pointer",
    fontWeight: 500, transition: "all 0.15s",
  },

  // Modals Base & Overlays
  overlay: {
    position: "fixed", inset: 0, background: "rgba(15, 23, 42, 0.6)",
    display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
    backdropFilter: "blur(4px)", padding: 16,
  },
  modal: {
    background: "#fff", borderRadius: 16, width: "100%", maxWidth: 480, maxHeight: "90vh",
    overflowY: "auto", padding: 32, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
  },
  modalTitle: { fontSize: 18, fontWeight: 800, color: "#0F172A" },
  formRow: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: 600, color: "#344054", display: "block", marginBottom: 6 },
  input: {
    width: "100%", padding: "10px 14px", border: "1px solid #CBD5E1",
    borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box",
    color: "#0F172A", transition: "all 0.2s",
  },
  select: {
    width: "100%", padding: "10px 14px", border: "1px solid #CBD5E1",
    borderRadius: 8, fontSize: 14, outline: "none", background: "#fff",
    boxSizing: "border-box", color: "#0F172A",
  },
  modalBtns: { display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 24 },
  btnPrimary: {
    padding: "10px 20px", background: "#0284C7", color: "#fff",
    border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer",
    transition: "background 0.2s",
  },
  btnSecondary: {
    padding: "10px 20px", background: "#fff", color: "#334155",
    border: "1px solid #CBD5E1", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer",
    transition: "all 0.15s",
  },
  btnDanger: {
    padding: "10px 20px", background: "#EF4444", color: "#fff",
    border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer",
    transition: "background 0.2s",
  },

  // Inventory Controls
  pageWrap: { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", height: "100%" },
  pageHeader: {
    padding: "24px 32px", background: "#fff", borderBottom: "1px solid #E2E8F0",
    display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0,
  },
  pageTitle: { fontSize: 22, fontWeight: 800, color: "#0F172A", letterSpacing: "-0.5px" },
  addBtn: {
    padding: "10px 18px", background: "#0284C7", color: "#fff",
    border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600,
    cursor: "pointer", display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap",
  },
  tableWrap: { flex: 1, overflowY: "auto", padding: "24px 32px" },
  tableCard: { background: "#fff", borderRadius: 12, border: "1px solid #E2E8F0", overflow: "hidden" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 14, textAlign: "left" },
  th: {
    padding: "14px 18px", borderBottom: "1px solid #E2E8F0", background: "#F8FAFC",
    fontSize: 12, fontWeight: 700, color: "#64748B", textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  td: { padding: "16px 18px", borderBottom: "1px solid #F1F5F9", color: "#334155" },
  actionBtns: { display: "flex", gap: 8 },
  iconBtn: (color) => ({
    width: 32, height: 32, border: "1px solid", borderColor: color ? `${color}40` : "#CBD5E1",
    borderRadius: 6, background: "#fff", cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
    color: color || "#475569", transition: "all 0.15s", flexShrink: 0,
  }),

  // Reports Widgets
  statsGrid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20,
    padding: "24px 32px 0", flexShrink: 0,
  },
  statCard: {
    background: "#fff", border: "1px solid #E2E8F0", borderRadius: 12,
    padding: "20px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
  },
  statLabel: { fontSize: 13, color: "#64748B", fontWeight: 600 },
  statValue: { fontSize: 26, fontWeight: 800, marginTop: 6, letterSpacing: "-0.5px" },
  statSub: { fontSize: 12, marginTop: 4, fontWeight: 500 },

  // Printable Receipt Container
  receiptModal: {
    background: "#fff", borderRadius: 16, width: "100%", maxWidth: 360, padding: "32px 28px",
    boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)", border: "1px solid #E2E8F0",
  },
  receiptTitle: { textAlign: "center", fontSize: 20, fontWeight: 800, color: "#0F172A", letterSpacing: "-0.5px" },
  receiptSub: { textAlign: "center", fontSize: 13, color: "#64748B", marginTop: 4, marginBottom: 24 },
  receiptDivider: { borderTop: "1px dashed #CBD5E1", margin: "16px 0" },
  receiptRow: { display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 6, color: "#334155" },
  receiptTotal: { display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 800, marginTop: 12, color: "#0F172A" },
  receiptChange: { display: "flex", justifyContent: "space-between", fontSize: 14, color: "#16A34A", marginTop: 6, fontWeight: 600 },

  // Checkouts Cash Desk
  paymentInput: {
    width: "100%", padding: "14px", border: "2px solid #0284C7",
    borderRadius: 8, fontSize: 24, fontWeight: 800, outline: "none",
    textAlign: "right", color: "#0F172A", background: "#F8FAFC", boxSizing: "border-box",
  },
  changeDisplay: {
    background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 10,
    padding: "16px", marginTop: 16, textAlign: "center",
  },
};

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function RetailPOS() {
  const [tab, setTab] = useState("pos");
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [discount, setDiscount] = useState("");
  const [modal, setModal] = useState(null);
  const [editTarget, setEditTarget] = useState(null);
  const [productForm, setProductForm] = useState({ name: "", price: "", cost: "", stock: "", category: "Others", barcode: "" });
  const [cashInput, setCashInput] = useState("");
  const [lastReceipt, setLastReceipt] = useState(null);
  const [toast, setToast] = useState(null);
  const [storeName, setStoreName] = useState("RetailPOS");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "products"), orderBy("name"));
    const unsub = onSnapshot(q, (snap) => {
      setProducts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsub;
  }, []);

  useEffect(() => {
    const q = query(collection(db, "transactions"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setTransactions(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return unsub;
  }, []);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const addToCart = (product) => {
    if (product.stock <= 0) return showToast("Out of stock!", "error");
    setCart((prev) => {
      const ex = prev.find((i) => i.id === product.id);
      if (ex) {
        if (ex.qty >= product.stock) { showToast("Max stock reached", "error"); return prev; }
        return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((i) => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i)
        .filter((i) => i.qty > 0)
    );
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));
  const clearCart = () => setCart([]);

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discountAmt = Math.min(Number(discount) || 0, subtotal);
  const total = subtotal - discountAmt;
  const cashAmt = Number(cashInput) || 0;
  const change = cashAmt - total;

  const handleCheckout = async () => {
    if (cashAmt < total) return showToast("Insufficient cash amount", "error");
    try {
      const txn = {
        items: cart.map((i) => ({ id: i.id, name: i.name, qty: i.qty, price: i.price })),
        subtotal,
        discount: discountAmt,
        total,
        cash: cashAmt,
        change,
        createdAt: serverTimestamp(),
      };
      await addDoc(collection(db, "transactions"), txn);
      await Promise.all(
        cart.map((i) => {
          const p = products.find((p) => p.id === i.id);
          return updateDoc(doc(db, "products", i.id), { stock: p.stock - i.qty });
        })
      );
      setLastReceipt({ ...txn, createdAt: new Date() });
      setCart([]);
      setDiscount("");
      setCashInput("");
      setModal("receipt");
    } catch (e) {
      showToast("Checkout failed: " + e.message, "error");
    }
  };

  const openAddProduct = () => {
    setProductForm({ name: "", price: "", cost: "", stock: "", category: "Others", barcode: "" });
    setEditTarget(null);
    setModal("addProduct");
  };

  const openEditProduct = (p) => {
    setProductForm({ name: p.name, price: p.price, cost: p.cost || "", stock: p.stock, category: p.category || "Others", barcode: p.barcode || "" });
    setEditTarget(p);
    setModal("editProduct");
  };

  const handleSaveProduct = async () => {
    if (!productForm.name || !productForm.price || productForm.stock === "") return showToast("Fill required fields", "error");
    const data = {
      name: productForm.name.trim(),
      price: parseFloat(productForm.price),
      cost: parseFloat(productForm.cost) || 0,
      stock: parseInt(productForm.stock),
      category: productForm.category,
      barcode: productForm.barcode.trim(),
    };
    try {
      if (editTarget) {
        await updateDoc(doc(db, "products", editTarget.id), data);
        showToast("Product updated");
      } else {
        await addDoc(collection(db, "products"), { ...data, createdAt: serverTimestamp() });
        showToast("Product added");
      }
      setModal(null);
    } catch (e) {
      showToast("Save failed: " + e.message, "error");
    }
  };

  const handleDeleteProduct = async () => {
    try {
      await deleteDoc(doc(db, "products", editTarget.id));
      showToast("Product deleted");
      setModal(null);
      setEditTarget(null);
    } catch (e) {
      showToast("Delete failed", "error");
    }
  };

  const filteredProducts = products.filter((p) => {
    const matchCat = category === "All" || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || (p.barcode && p.barcode.includes(search));
    return matchCat && matchSearch;
  });

  const todayStart = new Date(); todayStart.setHours(0, 0, 0, 0);
  const todayTxns = transactions.filter((t) => {
    if (!t.createdAt) return false;
    const d = t.createdAt.toDate ? t.createdAt.toDate() : new Date(t.createdAt);
    return d >= todayStart;
  });
  const todaySales = todayTxns.reduce((s, t) => s + (t.total || 0), 0);
  const todayCount = todayTxns.length;
  const totalItems = products.reduce((s, p) => s + p.stock, 0);
  const lowStock = products.filter((p) => p.stock <= 5 && p.stock > 0).length;

  return (
    <div style={styles.app}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarLogo}>
          <div style={styles.logoText}>{storeName}</div>
          <div style={styles.logoSub}>Point of Sale System</div>
        </div>
        <div style={styles.sidebarNav}>
          {[
            { id: "pos", label: "Sales Counter", Icon: Icon.Cart },
            { id: "inventory", label: "Inventory Stock", Icon: Icon.Package },
            { id: "reports", label: "Analytics Reports", Icon: Icon.ChartBar },
            { id: "settings", label: "System Settings", Icon: Icon.Settings },
          ].map(({ id, label, Icon: Ic }) => (
            <div key={id} style={styles.navItem(tab === id)} onClick={() => setTab(id)}>
              <Ic /> {label}
            </div>
          ))}
        </div>
        <div style={{ padding: "16px 20px", borderTop: "1px solid #1E293B" }}>
          <div style={{ fontSize: 12, color: "#64748B", fontWeight: 500 }}>
            {new Date().toLocaleDateString("en-PH", { weekday: "short", year: "numeric", month: "short", day: "numeric" })}
          </div>
        </div>
      </div>

      {/* Main Terminal Viewport */}
      <div style={styles.main}>
        {tab === "pos" && <POSView {...{ filteredProducts, search, setSearch, category, setCategory, cart, addToCart, updateQty, removeFromCart, clearCart, subtotal, discount, setDiscount, discountAmt, total, setModal, loading }} />}
        {tab === "inventory" && <InventoryView {...{ products, openAddProduct, openEditProduct, setEditTarget, setModal }} />}
        {tab === "reports" && <ReportsView {...{ todaySales, todayCount, totalItems, lowStock, transactions, products }} />}
        {tab === "settings" && <SettingsView storeName={storeName} setStoreName={setStoreName} />}
      </div>

      {/* Product Mutation Modal */}
      {(modal === "addProduct" || modal === "editProduct") && (
        <div style={styles.overlay} onClick={(e) => e.target === e.currentTarget && setModal(null)}>
          <div style={styles.modal}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <div style={styles.modalTitle}>{modal === "addProduct" ? "Create New Product" : "Modify Product Properties"}</div>
              <button style={styles.iconBtn()} onClick={() => setModal(null)}><Icon.X /></button>
            </div>
            {[
              { label: "Product Label Name *", key: "name", type: "text" },
              { label: "Selling Retail Price (₱) *", key: "price", type: "number" },
              { label: "Wholesale Cost Price (₱)", key: "cost", type: "number" },
              { label: "Physical Stock Quantity *", key: "stock", type: "number" },
              { label: "SKU Serial / Barcode", key: "barcode", type: "text" },
            ].map(({ label, key, type }) => (
              <div key={key} style={styles.formRow}>
                <label style={styles.label}>{label}</label>
                <input style={styles.input} type={type} value={productForm[key]}
                  onChange={(e) => setProductForm({ ...productForm, [key]: e.target.value })} />
              </div>
            ))}
            <div style={styles.formRow}>
              <label style={styles.label}>Product Category Group</label>
              <select style={styles.select} value={productForm.category}
                onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}>
                {CATEGORIES.filter((c) => c !== "All").map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div style={styles.modalBtns}>
              {modal === "editProduct" && (
                <button style={{ ...styles.btnDanger, marginRight: "auto" }} onClick={() => setModal("deleteProduct")}>Delete Product</button>
              )}
              <button style={styles.btnSecondary} onClick={() => setModal(null)}>Dismiss</button>
              <button style={styles.btnPrimary} onClick={handleSaveProduct}>Save Records</button>
            </div>
          </div>
        </div>
      )}

      {/* Deletion Warning Prompt */}
      {modal === "deleteProduct" && (
        <div style={styles.overlay}>
          <div style={{ ...styles.modal, width: 400 }}>
            <div style={{ ...styles.modalTitle, color: "#EF4444" }}>Confirm Permanent Deletion</div>
            <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.5, margin: "14px 0 24px" }}>
              Are you sure you want to drop <strong>{editTarget?.name}</strong> from the catalog? This operation modifies live indices and cannot be undone.
            </p>
            <div style={styles.modalBtns}>
              <button style={styles.btnSecondary} onClick={() => setModal("editProduct")}>Abort</button>
              <button style={styles.btnDanger} onClick={handleDeleteProduct}>Confirm Erase</button>
            </div>
          </div>
        </div>
      )}

      {/* Cash Processing Desk */}
      {modal === "payment" && (
        <div style={styles.overlay} onClick={(e) => e.target === e.currentTarget && setModal(null)}>
          <div style={{ ...styles.modal, width: 420 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <div style={styles.modalTitle}>Order Payment Desk</div>
              <button style={styles.iconBtn()} onClick={() => setModal(null)}><Icon.X /></button>
            </div>
            <div style={{ background: "#F8FAFC", borderRadius: 12, padding: "16px 20px", marginBottom: 20, border: "1px solid #E2E8F0" }}>
              <div style={styles.subtotalRow}><span>Subtotal Gross</span><span>{peso(subtotal)}</span></div>
              {discountAmt > 0 && <div style={{ ...styles.subtotalRow, color: "#EF4444" }}><span>Markdown Deductions</span><span>- {peso(discountAmt)}</span></div>}
              <div style={{ ...styles.totalRow, margin: "12px 0 0", borderTop: "1px solid #E2E8F0", paddingTop: 12 }}><span>Total Due</span><span style={{ color: "#0284C7" }}>{peso(total)}</span></div>
            </div>
            <label style={styles.label}>Cash Tendered Received (₱)</label>
            <input
              style={styles.paymentInput} type="number" value={cashInput}
              onChange={(e) => setCashInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && change >= 0 && handleCheckout()}
              autoFocus placeholder="0.00"
            />
            {cashAmt >= total && cashAmt > 0 && (
              <div style={styles.changeDisplay}>
                <div style={{ fontSize: 13, color: "#475569", fontWeight: 600 }}>Calculated Balance Change</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#16A34A", marginTop: 4 }}>{peso(change)}</div>
              </div>
            )}
            <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
              {[total, Math.ceil(total / 100) * 100, Math.ceil(total / 500) * 500, 1000].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4).map((amt) => (
                <button key={amt} style={{ ...styles.btnSecondary, flex: 1, fontSize: 12, padding: "8px 4px" }}
                  onClick={() => setCashInput(amt.toString())}>{peso(amt)}</button>
              ))}
            </div>
            <div style={styles.modalBtns}>
              <button style={styles.btnSecondary} onClick={() => setModal(null)}>Back</button>
              <button style={{ ...styles.btnPrimary, flex: 1, opacity: change < 0 ? 0.5 : 1 }}
                disabled={change < 0} onClick={handleCheckout}>
                Complete Transaction
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invoice Ticket Receipt View */}
      {modal === "receipt" && lastReceipt && (
        <div style={styles.overlay}>
          <div style={styles.receiptModal}>
            <div style={styles.receiptTitle}>{storeName}</div>
            <div style={styles.receiptSub}>
              {lastReceipt.createdAt instanceof Date ? lastReceipt.createdAt.toLocaleString("en-PH") : new Date().toLocaleString("en-PH")}
            </div>
            <div style={styles.receiptDivider} />
            {lastReceipt.items?.map((item, i) => (
              <div key={i} style={styles.receiptRow}>
                <span>{item.name} <small style={{ color: "#64748B" }}>x{item.qty}</small></span>
                <span style={{ fontWeight: 600 }}>{peso(item.price * item.qty)}</span>
              </div>
            ))}
            <div style={styles.receiptDivider} />
            <div style={styles.receiptRow}><span>Subtotal</span><span>{peso(lastReceipt.subtotal)}</span></div>
            {lastReceipt.discount > 0 && (
              <div style={{ ...styles.receiptRow, color: "#EF4444" }}><span>Markdown Disc.</span><span>- {peso(lastReceipt.discount)}</span></div>
            )}
            <div style={styles.receiptTotal}><span>NET TOTAL</span><span>{peso(lastReceipt.total)}</span></div>
            <div style={{ ...styles.receiptRow, marginTop: 8 }}><span>Cash Paid</span><span>{peso(lastReceipt.cash)}</span></div>
            <div style={styles.receiptChange}><span>Change Returned</span><span>{peso(lastReceipt.change)}</span></div>
            <div style={styles.receiptDivider} />
            <div style={{ textAlign: "center", fontSize: 12, color: "#94A3B8", fontWeight: 500 }}>System Invoice Generation Complete.</div>
            <div style={{ ...styles.modalBtns, justifyContent: "center", marginTop: 20 }}>
              <button style={{ ...styles.btnPrimary, width: "100%" }} onClick={() => setModal(null)}>
                <Icon.Check /> Print & Close Registry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* System Banner Notifications */}
      {toast && (
        <div style={{
          position: "fixed", bottom: 32, right: 32, zIndex: 9999,
          background: toast.type === "error" ? "#1E293B" : "#0F172A",
          borderLeft: `4px solid ${toast.type === "error" ? "#EF4444" : "#10B981"}`,
          color: "#fff", padding: "14px 24px", borderRadius: 8, fontSize: 14,
          fontWeight: 600, boxShadow: "0 20px 25px -5px rgba(0,0,0,0.3)",
        }}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}

// ─── POS VIEW SUBMODULE ──────────────────────────────────────────────────────
function POSView({ filteredProducts, search, setSearch, category, setCategory, cart, addToCart, updateQty, removeFromCart, clearCart, subtotal, discount, setDiscount, discountAmt, total, setModal, loading }) {
  return (
    <>
      <div style={styles.posLeft}>
        <div style={styles.posSearch}>
          <div style={styles.searchWrap}>
            <span style={styles.searchIcon}><Icon.Search /></span>
            <input style={styles.searchInput} placeholder="Scan device SKU or lookup item nomenclature..."
              value={search} onChange={(e) => setSearch(e.target.value)} autoFocus />
          </div>
        </div>
        <div style={styles.catBar}>
          {CATEGORIES.map((c) => (
            <button key={c} style={styles.catBtn(category === c)} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
        <div style={styles.productGrid}>
          {loading && <div style={{ gridColumn: "1/-1", textAlign: "center", color: "#64748B", padding: 40, fontSize: 14, fontWeight: 500 }}>Refreshing local datastore indexes...</div>}
          {!loading && filteredProducts.length === 0 && (
            <div style={{ gridColumn: "1/-1", textAlign: "center", color: "#64748B", padding: 40, fontSize: 14, fontWeight: 500 }}>No products match active parameters.</div>
          )}
          {filteredProducts.map((p) => {
            const low = p.stock <= 5 && p.stock > 0;
            const out = p.stock <= 0;
            return (
              <div key={p.id} style={{ ...styles.productCard(low || out), opacity: out ? 0.6 : 1 }}
                onClick={() => !out && addToCart(p)}>
                {low && !out && <span style={styles.lowBadge(false)}>LOW STOCK</span>}
                {out && <span style={styles.lowBadge(true)}>DEPLETED</span>}
                <div>
                  <div style={{ marginBottom: 10, color: "#0284C7" }}><Icon.Tag /></div>
                  <div style={styles.productName}>{p.name}</div>
                  <div style={styles.productCategory}>{p.category || "Others"}</div>
                </div>
                <div>
                  <div style={styles.productPrice}>{peso(p.price)}</div>
                  <div style={styles.productStock(low || out)}>In Stock: {p.stock}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={styles.cartPanel}>
        <div style={styles.cartHeader}>
          <div style={styles.cartTitle}><Icon.Cart /> Active Ledger <span style={{ fontSize: 13, fontWeight: 600, color: "#64748B" }}>({cart.reduce((s, i) => s + i.qty, 0)} units)</span></div>
          {cart.length > 0 && <button style={styles.clearBtn} onClick={() => confirm("Void active checkout line items?") && clearCart()}>Void Items</button>}
        </div>

        {cart.length === 0 ? (
          <div style={styles.cartEmpty}>
            <div style={{ color: "#CBD5E1" }}><Icon.Cart /></div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#475569" }}>Terminal Line Empty</div>
            <div style={{ fontSize: 12, color: "#94A3B8" }}>Dispatch system units via the catalog matrix grid.</div>
          </div>
        ) : (
          <div style={styles.cartItems}>
            {cart.map((item) => (
              <div key={item.id} style={styles.cartItem}>
                <div style={{ flex: 1, marginRight: 8 }}>
                  <div style={styles.cartItemName}>{item.name}</div>
                  <div style={styles.cartItemPrice}>{peso(item.price)}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <button style={styles.qtyBtn} onClick={() => updateQty(item.id, -1)}><Icon.Minus /></button>
                  <span style={styles.qtyNum}>{item.qty}</span>
                  <button style={styles.qtyBtn} onClick={() => updateQty(item.id, 1)}><Icon.Plus /></button>
                </div>
                <div style={{ minWidth: 72, textAlign: "right", fontSize: 14, fontWeight: 700, color: "#0F172A" }}>
                  {peso(item.price * item.qty)}
                </div>
                <button style={{ ...styles.qtyBtn, border: "none", color: "#EF4444", marginLeft: 6 }} onClick={() => removeFromCart(item.id)}>
                  <Icon.Trash />
                </button>
              </div>
            ))}
          </div>
        )}

        <div style={styles.cartFooter}>
          <div style={styles.subtotalRow}><span>Gross Subtotal</span><span>{peso(subtotal)}</span></div>
          <div style={styles.discountRow}>
            <span style={{ fontSize: 13, color: "#64748B", display: "flex", alignItems: "center", gap: 6, fontWeight: 500 }}>
              <Icon.Discount /> Apply Manual Rebate (₱)
            </span>
            <input style={styles.discountInput} type="number" min="0" value={discount}
              onChange={(e) => setDiscount(e.target.value)} placeholder="0.00" />
          </div>
          {discountAmt > 0 && (
            <div style={{ ...styles.subtotalRow, color: "#EF4444" }}>
              <span>Total Reductions</span><span>- {peso(discountAmt)}</span>
            </div>
          )}
          <div style={styles.totalRow}><span>Net Payables</span><span style={{ color: "#0284C7" }}>{peso(total)}</span></div>
          <button style={{ ...styles.payBtn, opacity: cart.length === 0 ? 0.5 : 1 }}
            disabled={cart.length === 0} onClick={() => setModal("payment")}>
            <Icon.Cash /> Open Bill Settlement
          </button>
        </div>
      </div>
    </>
  );
}

// ─── INVENTORY SUBMODULE ─────────────────────────────────────────────────────
function InventoryView({ products, openAddProduct, openEditProduct, setEditTarget, setModal }) {
  const [search, setSearch] = useState("");
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) || (p.barcode && p.barcode.includes(search))
  );

  return (
    <div style={styles.pageWrap}>
      <div style={styles.pageHeader}>
        <div style={styles.pageTitle}>Inventory Warehouse Registry</div>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={styles.searchWrap}>
            <span style={{ ...styles.searchIcon }}><Icon.Search /></span>
            <input style={{ ...styles.searchInput, width: 240 }} placeholder="Search stock catalog records..."
              value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <button style={styles.addBtn} onClick={openAddProduct}><Icon.Plus /> Provision Product</button>
        </div>
      </div>
      <div style={styles.tableWrap}>
        <div style={styles.tableCard}>
          <table style={styles.table}>
            <thead>
              <tr>
                {["Product Catalog Spec", "Grouping Category", "SKU Barcode", "Cost Unit", "Market Value", "Net Margin", "Available Stock", "Management"].map((h) => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const margin = p.cost ? (((p.price - p.cost) / p.price) * 100).toFixed(0) : "-";
                const low = p.stock <= 5;
                return (
                  <tr key={p.id} style={{ background: p.stock === 0 ? "#FFF5F5" : "transparent" }}>
                    <td style={{ ...styles.td, fontWeight: 600, color: "#0F172A" }}>{p.name}</td>
                    <td style={styles.td}>
                      <span style={{ background: "#F1F5F9", borderRadius: 6, padding: "4px 10px", fontSize: 12, color: "#475569", fontWeight: 500 }}>
                        {p.category || "Others"}
                      </span>
                    </td>
                    <td style={{ ...styles.td, color: "#64748B", fontFamily: "monospace", fontSize: 13 }}>{p.barcode || "—"}</td>
                    <td style={styles.td}>{p.cost ? peso(p.cost) : "—"}</td>
                    <td style={{ ...styles.td, fontWeight: 600 }}>{peso(p.price)}</td>
                    <td style={{ ...styles.td, color: "#16A34A", fontWeight: 600 }}>{margin !== "-" ? `${margin}%` : "—"}</td>
                    <td style={styles.td}>
                      <span style={{ color: p.stock === 0 ? "#EF4444" : low ? "#D97706" : "#16A34A", fontWeight: 700 }}>
                        {p.stock === 0 ? "Out of Stock" : `${p.stock} units`}
                      </span>
                    </td>
                    <td style={styles.td}>
                      <div style={styles.actionBtns}>
                        <button style={styles.iconBtn("#0284C7")} onClick={() => openEditProduct(p)}>
                          <Icon.Edit />
                        </button>
                        <button style={styles.iconBtn("#EF4444")} onClick={() => { setEditTarget(p); setModal("deleteProduct"); }}>
                          <Icon.Trash />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: 48, color: "#64748B", fontSize: 14, fontWeight: 500 }}>No catalog listings map to parameters.</div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── ANALYTICS REPORTS SUBMODULE ─────────────────────────────────────────────
function ReportsView({ todaySales, todayCount, totalItems, lowStock, transactions, products }) {
  const allTime = transactions.reduce((s, t) => s + (t.total || 0), 0);

  return (
    <div style={styles.pageWrap}>
      <div style={styles.pageHeader}>
        <div style={styles.pageTitle}>System Analytics Hub</div>
        <div style={{ fontSize: 14, color: "#64748B", fontWeight: 500 }}>
          Terminal Cycle: {new Date().toLocaleDateString("en-PH", { month: "long", day: "numeric", year: "numeric" })}
        </div>
      </div>
      <div style={{ overflowY: "auto", flex: 1, padding: "0 0 32px" }}>
        <div style={styles.statsGrid}>
          {[
            { label: "Today's Gross Sales", value: peso(todaySales), sub: `${todayCount} desk sessions closed`, icon: <Icon.TrendUp />, color: "#16A34A" },
            { label: "Cumulative Volume Revenue", value: peso(allTime), sub: `${transactions.length} historical tallies`, icon: <Icon.ChartBar />, color: "#0284C7" },
            { label: "Tracked Warehouse SKU Volume", value: totalItems.toLocaleString(), sub: `${products.length} distinct item types`, icon: <Icon.Package />, color: "#4F46E5" },
            { label: "Urgent Stock Shortages", value: lowStock, sub: "require catalog allocation", icon: <Icon.AlertCircle />, color: lowStock > 0 ? "#EF4444" : "#16A34A" },
          ].map((s) => (
            <div key={s.label} style={styles.statCard}>
              <div style={{ color: s.color, marginBottom: 12 }}>{s.icon}</div>
              <div style={styles.statLabel}>{s.label}</div>
              <div style={{ ...styles.statValue, color: s.color }}>{s.value}</div>
              <div style={{ ...styles.statSub, color: s.color }}>{s.sub}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 32, padding: "0 32px" }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#0F172A", marginBottom: 16 }}>Live Desk Ledger Activity Stream</div>
          <div style={styles.tableCard}>
            <table style={styles.table}>
              <thead>
                <tr>
                  {["Timestamp", "Dispatched Contents", "Gross Line", "Reductions", "Net Collected", "Cash Input", "Change Balance"].map((h) => (
                    <th key={h} style={styles.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {transactions.slice(0, 30).map((t) => {
                  const date = t.createdAt?.toDate ? t.createdAt.toDate() : new Date();
                  return (
                    <tr key={t.id}>
                      <td style={{ ...styles.td, fontSize: 13, color: "#64748B" }}>
                        {date.toLocaleString("en-PH", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                      </td>
                      <td style={{ ...styles.td, fontSize: 13, maxWidth: 300, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {t.items?.map((i) => `${i.name} (x${i.qty})`).join(", ")}
                      </td>
                      <td style={styles.td}>{peso(t.subtotal || 0)}</td>
                      <td style={{ ...styles.td, color: "#EF4444" }}>{t.discount > 0 ? `- ${peso(t.discount)}` : "—"}</td>
                      <td style={{ ...styles.td, fontWeight: 700, color: "#0F172A" }}>{peso(t.total || 0)}</td>
                      <td style={styles.td}>{peso(t.cash || 0)}</td>
                      <td style={{ ...styles.td, color: "#16A34A", fontWeight: 600 }}>{peso(t.change || 0)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {transactions.length === 0 && (
              <div style={{ textAlign: "center", padding: 48, color: "#64748B" }}>No transaction records mapped inside the active instance pipeline.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CONFIGURATION SETTINGS SUBMODULE ────────────────────────────────────────
function SettingsView({ storeName, setStoreName }) {
  const [name, setName] = useState(storeName);

  return (
    <div style={styles.pageWrap}>
      <div style={styles.pageHeader}>
        <div style={styles.pageTitle}>System Configurations</div>
      </div>
      <div style={{ padding: "32px", maxWidth: 560 }}>
        <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 12, padding: 28, boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#0F172A", marginBottom: 20 }}>Point of Sale Profile Identity</div>
          <div style={styles.formRow}>
            <label style={styles.label}>Nomenclature Store Label Designation</label>
            <input style={styles.input} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <button style={styles.btnPrimary} onClick={() => setStoreName(name)}>Commit Changes</button>
        </div>

        <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 12, padding: 28, marginTop: 24, boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#0F172A", marginBottom: 12 }}>Cloud Architecture Sync Info</div>
          <div style={{ fontSize: 13, color: "#475569", lineHeight: 1.6 }}>
            Replace variables located in the <code style={{ background: "#F1F5F9", padding: "2px 6px", borderRadius: 4, fontFamily: "monospace" }}>firebaseConfig</code> parameters configuration structure in your local document root file layout code file.
            <br /><br />
            Configured Infrastructure Nodes Required:<br />
            • <code style={{ background: "#F1F5F9", padding: "2px 6px", borderRadius: 4, fontFamily: "monospace" }}>products</code> — Primary Item Index Array Matrix<br />
            • <code style={{ background: "#F1F5F9", padding: "2px 6px", borderRadius: 4, fontFamily: "monospace" }}>transactions</code> — Secure Transaction Vault Indexes
          </div>
        </div>
      </div>
    </div>
  );
}