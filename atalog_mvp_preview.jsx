import React, { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Bell,
  Camera,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  FileWarning,
  Globe,
  Home,
  Languages,
  Loader2,
  LogOut,
  MapPin,
  MessageCircle,
  Package,
  Search,
  Settings,
  ShieldCheck,
  Truck,
  Upload,
  User,
  Wallet,
} from "lucide-react";

const STORAGE_KEY = "atalog-webapp-state-v2";
const API_BASE = (import.meta?.env?.VITE_API_BASE_URL) || "http://localhost:4000";
const DEMO_CLIENT_ID = "11111111-1111-1111-1111-111111111111";
const DEMO_SHIPMENT_ID = "77777777-7777-7777-7777-777777777777";

const i18n = {
  fr: {
    brand: "ATALOG",
    tagline: "Plateforme web logistique intelligente",
    dashboard: "Dashboard",
    shipments: "Expéditions",
    carriers: "Transporteurs",
    tracking: "Suivi",
    messages: "Messages",
    profile: "Profil",
    where: "Créez une expédition, comparez les offres, suivez en temps réel.",
    newShipment: "Nouvelle expédition",
    createShipment: "Créer une expédition",
    pickupAddress: "Adresse de ramassage",
    destination: "Destination",
    weight: "Poids estimé",
    dimensions: "Dimensions",
    value: "Valeur déclarée",
    type: "Type de colis",
    parcelPhoto: "Photo du colis",
    insurance: "Assurance",
    insured: "Assuré",
    noInsurance: "Sans assurance",
    upload: "Téléverser",
    findOffers: "Trouver des offres",
    offersLive: "Offres live",
    choose: "Choisir",
    sponsored: "Sponsorisé",
    pickupEta: "Pickup",
    eta: "Délai",
    min: "min",
    day: "jour",
    days: "jours",
    activeShipment: "Expédition active",
    driverOnTheWay: "Ramasseur en route",
    verifyPickup: "Valider le pickup",
    nextStep: "Étape suivante",
    trackingCode: "Code ATALOG",
    carrierCode: "Code transporteur",
    status: "Statut",
    timeline: "Timeline",
    liveChat: "Chat en direct",
    claimCenter: "Centre de réclamation",
    claimType: "Type de problème",
    submit: "Soumettre",
    issue1: "Retard de livraison",
    issue2: "Colis endommagé",
    issue3: "Colis perdu",
    issue4: "Problème d’adresse",
    issue5: "Poids / dimensions",
    recent: "Activité récente",
    metrics: "Indicateurs",
    security: "Sécurité",
    verified: "Vérifié",
    kyc: "KYC validé",
    premium: "Premium",
    save: "Sauvegardé",
    reset: "Réinitialiser",
    settings: "Paramètres",
    webApp: "Web App",
    persistent: "Données persistantes locales",
    loading: "Chargement...",
    backendConnected: "API réelle branchée",
    backendFallback: "Mode fallback local",
    connectedShipment: "Shp API",
    claimSubmitted: "Réclamation enregistrée",
    quickMessages: "Messages rapides",
    supportCenter: "Support center",
    from: "De",
    to: "Vers",
    carrierPortal: "Portail transporteur",
    incomingRequests: "Demandes entrantes",
    proposeOffer: "Proposer une offre",
    rateGrid: "Grille tarifaire",
    routes: "Routes",
    analytics: "Analytics",
    noClaims: "Aucune réclamation",
  },
  en: {
    brand: "ATALOG",
    tagline: "Smart logistics web platform",
    dashboard: "Dashboard",
    shipments: "Shipments",
    carriers: "Carriers",
    tracking: "Tracking",
    messages: "Messages",
    profile: "Profile",
    where: "Create a shipment, compare offers, and track in real time.",
    newShipment: "New shipment",
    createShipment: "Create shipment",
    pickupAddress: "Pickup address",
    destination: "Destination",
    weight: "Estimated weight",
    dimensions: "Dimensions",
    value: "Declared value",
    type: "Package type",
    parcelPhoto: "Package photo",
    insurance: "Insurance",
    insured: "Insured",
    noInsurance: "No insurance",
    upload: "Upload",
    findOffers: "Find offers",
    offersLive: "Live offers",
    choose: "Choose",
    sponsored: "Sponsored",
    pickupEta: "Pickup",
    eta: "ETA",
    min: "min",
    day: "day",
    days: "days",
    activeShipment: "Active shipment",
    driverOnTheWay: "Driver on the way",
    verifyPickup: "Verify pickup",
    nextStep: "Next step",
    trackingCode: "ATALOG code",
    carrierCode: "Carrier code",
    status: "Status",
    timeline: "Timeline",
    liveChat: "Live chat",
    claimCenter: "Claim center",
    claimType: "Issue type",
    submit: "Submit",
    issue1: "Late delivery",
    issue2: "Damaged package",
    issue3: "Lost package",
    issue4: "Address issue",
    issue5: "Weight / size issue",
    recent: "Recent activity",
    metrics: "Metrics",
    security: "Security",
    verified: "Verified",
    kyc: "KYC verified",
    premium: "Premium",
    save: "Saved",
    reset: "Reset",
    settings: "Settings",
    webApp: "Web App",
    persistent: "Persistent local data",
    loading: "Loading...",
    backendConnected: "Real API connected",
    backendFallback: "Local fallback mode",
    connectedShipment: "API shipment",
    claimSubmitted: "Claim submitted",
    quickMessages: "Quick messages",
    supportCenter: "Support center",
    from: "From",
    to: "To",
    carrierPortal: "Carrier portal",
    incomingRequests: "Incoming requests",
    proposeOffer: "Propose offer",
    rateGrid: "Rate grid",
    routes: "Routes",
    analytics: "Analytics",
    noClaims: "No claims yet",
  },
  ar: {
    brand: "ATALOG",
    tagline: "منصة ويب لوجستية ذكية",
    dashboard: "لوحة التحكم",
    shipments: "الشحنات",
    carriers: "الناقلون",
    tracking: "التتبع",
    messages: "الرسائل",
    profile: "الحساب",
    where: "أنشئ شحنة، قارن العروض، وتتبع في الوقت الحقيقي.",
    newShipment: "شحنة جديدة",
    createShipment: "إنشاء شحنة",
    pickupAddress: "عنوان الاستلام",
    destination: "الوجهة",
    weight: "الوزن التقديري",
    dimensions: "الأبعاد",
    value: "القيمة المصرح بها",
    type: "نوع الطرد",
    parcelPhoto: "صورة الطرد",
    insurance: "التأمين",
    insured: "مؤمن",
    noInsurance: "بدون تأمين",
    upload: "رفع",
    findOffers: "ابحث عن العروض",
    offersLive: "عروض مباشرة",
    choose: "اختر",
    sponsored: "ممول",
    pickupEta: "الاستلام",
    eta: "المدة",
    min: "د",
    day: "يوم",
    days: "أيام",
    activeShipment: "شحنة نشطة",
    driverOnTheWay: "الجامع في الطريق",
    verifyPickup: "تأكيد الاستلام",
    nextStep: "المرحلة التالية",
    trackingCode: "رمز ATALOG",
    carrierCode: "رمز الناقل",
    status: "الحالة",
    timeline: "المسار",
    liveChat: "دردشة مباشرة",
    claimCenter: "مركز الشكايات",
    claimType: "نوع المشكلة",
    submit: "إرسال",
    issue1: "تأخر التسليم",
    issue2: "تلف الطرد",
    issue3: "ضياع الطرد",
    issue4: "مشكلة في العنوان",
    issue5: "الوزن / الحجم",
    recent: "النشاط الأخير",
    metrics: "المؤشرات",
    security: "الأمان",
    verified: "موثق",
    kyc: "الهوية موثقة",
    premium: "مميز",
    save: "محفوظ",
    reset: "إعادة ضبط",
    settings: "الإعدادات",
    webApp: "تطبيق ويب",
    persistent: "بيانات محلية محفوظة",
    loading: "جارٍ التحميل...",
    backendConnected: "تم ربط API الحقيقية",
    backendFallback: "وضع محلي احتياطي",
    connectedShipment: "شحنة API",
    claimSubmitted: "تم تسجيل الشكاية",
    quickMessages: "رسائل سريعة",
    supportCenter: "مركز الدعم",
    from: "من",
    to: "إلى",
    carrierPortal: "بوابة الناقل",
    incomingRequests: "الطلبات الواردة",
    proposeOffer: "قدّم عرضاً",
    rateGrid: "شبكة الأسعار",
    routes: "المسارات",
    analytics: "التحليلات",
    noClaims: "لا توجد شكايات بعد",
  },
};

const DEFAULT_STATE = {
  lang: "fr",
  section: "dashboard",
  backendMode: "disconnected",
  form: {
    pickup: "Agadir Bay, Agadir",
    destination: "Casablanca Maarif, Casablanca",
    weight: "2.2 kg",
    dimensions: "30 x 20 x 10 cm",
    value: "1200 MAD",
    type: "Parcel",
    insured: true,
    photoUploaded: false,
  },
  shipment: {
    id: DEMO_SHIPMENT_ID,
    status: "assigned",
    trackingCode: "ATL-2026-000458",
    carrierCode: "DHL-8392392",
    timelineIndex: 2,
    otp: "1539",
    claims: [],
    driver: {
      name: "Ahmed",
      eta: 8,
      vehicle: "Kangoo",
      rating: 4.8,
    },
  },
  selectedOfferId: 1,
  claimType: 0,
  messages: [
    { id: 1, from: "driver", text: "I’m arriving in 8 min.", time: "09:21" },
    { id: 2, from: "client", text: "Perfect, I’m preparing the parcel.", time: "09:22" },
    { id: 3, from: "driver", text: "Please keep the OTP ready.", time: "09:23" },
  ],
  offers: [
    { id: 1, name: "DHL", price: 85, pickupEta: 12, etaMin: 1, etaMax: 2, rating: 4.9, premium: true, logo: "DH" },
    { id: 2, name: "Aramex", price: 72, pickupEta: 18, etaMin: 2, etaMax: 3, rating: 4.8, premium: false, logo: "AR" },
    { id: 3, name: "Atlas Local", price: 55, pickupEta: 22, etaMin: 3, etaMax: 4, rating: 4.4, premium: false, logo: "AT" },
  ],
};

const timelineBase = [
  "Pickup created",
  "Driver assigned",
  "Pickup verified",
  "Handed to carrier",
  "In transit",
  "Delivered",
];

const quickMessages = [
  "I’m arriving in 5 min",
  "Traffic delay",
  "Please prepare OTP",
  "Need exact location",
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function loadState() {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : DEFAULT_STATE;
  } catch {
    return DEFAULT_STATE;
  }
}

function saveState(state) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

async function api<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `HTTP ${response.status}`);
  }

  return response.json() as Promise<T>;
}

function MetricCard({ label, value, icon: Icon, hint }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-neutral-950/70 p-5 shadow-lg">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">{label}</span>
        <Icon className="h-5 w-5 text-[#B6E214]" />
      </div>
      <div className="mt-4 text-3xl font-bold text-white">{value}</div>
      {hint ? <div className="mt-1 text-sm text-neutral-500">{hint}</div> : null}
    </div>
  );
}

function SidebarItem({ active, icon: Icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition",
        active ? "bg-[#B6E214] text-black" : "text-neutral-300 hover:bg-neutral-900"
      )}
    >
      <Icon className="h-5 w-5" />
      <span className="font-medium">{label}</span>
    </button>
  );
}

function OfferCard({ offer, selected, t, onSelect }) {
  return (
    <button
      onClick={() => onSelect(offer.id)}
      className={cn(
        "w-full rounded-3xl border p-5 text-left transition",
        selected ? "border-[#B6E214] bg-[#B6E214]/10" : "border-white/10 bg-neutral-950/60 hover:border-white/20"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B6E214] font-black text-black">
            {offer.logo}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold text-white">{offer.name}</span>
              {offer.premium && (
                <span className="rounded-full bg-[#B6E214]/15 px-2 py-1 text-[10px] font-medium text-[#B6E214]">
                  {t.sponsored}
                </span>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-3 text-sm text-neutral-400">
              <span>⭐ {offer.rating}</span>
              <span>{t.pickupEta}: {offer.pickupEta} {t.min}</span>
              <span>{offer.etaMin}-{offer.etaMax} {offer.etaMax > 1 ? t.days : t.day}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-[#B6E214]">{offer.price} MAD</div>
          <div className="text-xs text-neutral-500">TTC</div>
        </div>
      </div>
    </button>
  );
}

export default function ATALOGWebApplication() {
  const [state, setState] = useState(() => loadState());
  const [loading, setLoading] = useState(false);
  const [booted, setBooted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => setBooted(true), []);
  useEffect(() => {
    if (booted) saveState(state);
  }, [state, booted]);

  useEffect(() => {
    connectToBackend();
  }, []);

  const t = i18n[state.lang];
  const rtl = state.lang === "ar";
  const selectedOffer = state.offers.find((item) => item.id === state.selectedOfferId) || state.offers[0];
  const rankedOffers = useMemo(
    () => [...state.offers].sort((a, b) => (b.premium ? 3 : 0) + b.rating - ((a.premium ? 3 : 0) + a.rating)),
    [state.offers]
  );
  const issues = [t.issue1, t.issue2, t.issue3, t.issue4, t.issue5];

  function patch(partial) {
    setState((prev) => ({ ...prev, ...partial }));
  }

  function patchForm(partial) {
    setState((prev) => ({ ...prev, form: { ...prev.form, ...partial } }));
  }

  function patchShipment(partial) {
    setState((prev) => ({ ...prev, shipment: { ...prev.shipment, ...partial } }));
  }

  async function connectToBackend() {
    try {
      setLoading(true);
      setError("");
      await api("/health");
      const tracking = await api<any[]>(`/tracking/${DEMO_SHIPMENT_ID}`);
      const offers = await api<any[]>(`/offers/shipment/${DEMO_SHIPMENT_ID}`);
      const messages = await api<any[]>(`/chat/shipment/${DEMO_SHIPMENT_ID}`);
      const shipment = await api<any>(`/shipments/${DEMO_SHIPMENT_ID}`);
      const claims = await api<any[]>(`/claims/shipment/${DEMO_SHIPMENT_ID}`);

      patch({
        backendMode: "connected",
        offers: offers.map((o, index) => ({
          id: o.id || index + 1,
          name: o.name,
          price: Number(o.price),
          pickupEta: Number(o.pickup_eta_min || 15),
          etaMin: Number(o.delivery_eta_min_days || 1),
          etaMax: Number(o.delivery_eta_max_days || 2),
          rating: Number(o.rating_snapshot || 4.5),
          premium: Boolean(o.premium_snapshot),
          logo: (o.code || o.name || "AT").slice(0, 2).toUpperCase(),
        })),
        messages: messages.map((m) => ({
          id: m.id,
          from: m.sender_role,
          text: m.message,
          time: new Date(m.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        })),
      });

      patchShipment({
        id: shipment.id,
        status: shipment.status,
        trackingCode: shipment.tracking_code,
        carrierCode: shipment.carrier_tracking_code || "",
        timelineIndex: Math.min(tracking.length, timelineBase.length - 1),
        otp: shipment.otp_code || DEFAULT_STATE.shipment.otp,
        claims: claims.map((c) => ({
          id: c.id,
          type: c.issue_type,
          createdAt: new Date(c.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        })),
      });
    } catch (e) {
      setError("Backend unreachable. Using local fallback.");
      patch({ backendMode: "fallback" });
    } finally {
      setLoading(false);
    }
  }

  async function handleFindOffers() {
    try {
      setLoading(true);
      setError("");
      const created = await api<any>("/shipments", {
        method: "POST",
        body: JSON.stringify({
          clientId: DEMO_CLIENT_ID,
          pickupAddress: state.form.pickup,
          destinationAddress: state.form.destination,
          weight: state.form.weight,
          dimensions: state.form.dimensions,
          declaredValue: state.form.value,
          packageType: state.form.type,
          insured: state.form.insured,
          photoUploaded: state.form.photoUploaded,
        }),
      });

      const offers = await api<any[]>(`/offers/shipment/${created.id}`).catch(() => []);

      patchShipment({
        id: created.id,
        trackingCode: created.trackingCode,
        otp: created.otpCode,
        status: created.status,
        carrierCode: "",
        timelineIndex: 0,
        claims: [],
      });

      if (offers.length) {
        patch({
          offers: offers.map((o, index) => ({
            id: o.id || index + 1,
            name: o.name,
            price: Number(o.price),
            pickupEta: Number(o.pickup_eta_min || 15),
            etaMin: Number(o.delivery_eta_min_days || 1),
            etaMax: Number(o.delivery_eta_max_days || 2),
            rating: Number(o.rating_snapshot || 4.5),
            premium: Boolean(o.premium_snapshot),
            logo: (o.code || o.name || "AT").slice(0, 2).toUpperCase(),
          })),
          selectedOfferId: offers[0]?.id,
        });
      }

      patch({ section: "carriers" });
      patchShipment({ status: "offered", timelineIndex: 1 });
    } catch {
      patch({ section: "carriers", backendMode: "fallback" });
      patchShipment({ status: "offered", timelineIndex: 1 });
    } finally {
      setLoading(false);
    }
  }

  async function handleChooseOffer() {
    try {
      setLoading(true);
      setError("");
      const response = await api<any>(`/shipments/${state.shipment.id}/select-offer`, {
        method: "POST",
        body: JSON.stringify({ offerId: selectedOffer.id }),
      });
      patchShipment({
        status: response.status,
        carrierCode: response.carrierTrackingCode,
        timelineIndex: 2,
      });
      patch({ section: "tracking" });
    } catch {
      patchShipment({
        status: "selected",
        carrierCode: `${selectedOffer.logo}-${Math.floor(100000 + Math.random() * 900000)}`,
        timelineIndex: 2,
      });
      patch({ section: "tracking", backendMode: "fallback" });
    } finally {
      setLoading(false);
    }
  }

  async function handleAdvanceTracking() {
    try {
      setLoading(true);
      setError("");
      const response = await api<any>(`/tracking/${state.shipment.id}/advance`, { method: "POST" });
      const tracking = await api<any[]>(`/tracking/${state.shipment.id}`);
      patchShipment({
        status: response.status,
        timelineIndex: Math.min(tracking.length, timelineBase.length - 1),
      });
    } catch {
      const nextIndex = Math.min(timelineBase.length - 1, state.shipment.timelineIndex + 1);
      patchShipment({ timelineIndex: nextIndex, status: nextIndex >= 5 ? "delivered" : "in_transit" });
      patch({ backendMode: "fallback" });
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmitClaim() {
    try {
      setLoading(true);
      setError("");
      const claim = await api<any>("/claims", {
        method: "POST",
        body: JSON.stringify({
          shipmentId: state.shipment.id,
          clientId: DEMO_CLIENT_ID,
          issueType: issues[state.claimType],
        }),
      });

      patchShipment({
        claims: [
          ...state.shipment.claims,
          {
            id: claim.id,
            type: claim.issue_type,
            createdAt: new Date(claim.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ],
      });

      patch({
        messages: [
          ...state.messages,
          {
            id: Date.now(),
            from: "support",
            text: t.claimSubmitted,
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ],
        section: "messages",
      });
    } catch {
      patchShipment({
        claims: [
          ...state.shipment.claims,
          {
            id: `local-${Date.now()}`,
            type: issues[state.claimType],
            createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ],
      });
      patch({ backendMode: "fallback", section: "messages" });
    } finally {
      setLoading(false);
    }
  }

  function resetApp() {
    const fresh = {
      ...DEFAULT_STATE,
      shipment: {
        ...DEFAULT_STATE.shipment,
        trackingCode: `ATL-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`,
      },
    };
    setState(fresh);
    saveState(fresh);
  }

  const sidebar = [
    { id: "dashboard", label: t.dashboard, icon: Home },
    { id: "shipments", label: t.shipments, icon: Package },
    { id: "carriers", label: t.carriers, icon: Truck },
    { id: "tracking", label: t.tracking, icon: MapPin },
    { id: "messages", label: t.messages, icon: MessageCircle },
    { id: "profile", label: t.profile, icon: User },
  ];

  const DashboardSection = () => (
    <>
      <div className="rounded-[32px] bg-[#B6E214] p-6 text-black shadow-xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.25em]">{t.brand}</div>
            <h1 className="mt-3 text-4xl font-bold">{t.dashboard}</h1>
            <p className="mt-2 max-w-2xl text-base text-black/70">{t.where}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => patch({ section: "shipments" })} className="rounded-2xl bg-black px-5 py-3 font-semibold text-white">
              {t.newShipment}
            </button>
            <button onClick={() => patch({ section: "tracking" })} className="rounded-2xl bg-white/80 px-5 py-3 font-semibold text-black">
              {t.tracking}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label={t.metrics} value="1,284" hint="Shipments / month" icon={BarChart3} />
        <MetricCard label={t.security} value="98%" hint={t.verified} icon={ShieldCheck} />
        <MetricCard label={t.offersLive} value={state.offers.length} hint="Active carriers" icon={Truck} />
        <MetricCard label={t.claimCenter} value={state.shipment.claims.length} hint="Open claims" icon={FileWarning} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[32px] border border-white/10 bg-neutral-950/80 p-6 shadow-xl">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-lg font-semibold text-white">{t.activeShipment}</div>
              <div className="text-sm text-neutral-500">{state.shipment.trackingCode}</div>
            </div>
            <div className="rounded-full bg-[#B6E214]/15 px-3 py-1 text-xs font-medium text-[#B6E214]">{t.verified}</div>
          </div>
          <div className="h-72 rounded-[24px] bg-gradient-to-br from-neutral-800 to-neutral-950 p-5">
            <div className="flex items-center justify-between text-sm text-neutral-300">
              <span>{t.from} {state.form.pickup}</span>
              <MapPin className="h-4 w-4 text-[#B6E214]" />
            </div>
            <div className="mt-8 flex h-40 items-center justify-center rounded-[20px] border border-dashed border-white/10 text-neutral-500">
              Web map area • pickup zone • route • nearby drivers
            </div>
            <div className="mt-4 flex items-center justify-between text-sm text-neutral-400">
              <span>{t.to} {state.form.destination}</span>
              <span>{selectedOffer.name}</span>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-neutral-950/80 p-6 shadow-xl">
          <div className="mb-4 flex items-center justify-between">
            <div className="text-lg font-semibold text-white">{t.recent}</div>
            <div className={cn(
              "rounded-full px-3 py-1 text-xs",
              state.backendMode === "connected" ? "bg-emerald-500/15 text-emerald-400" : "bg-amber-500/15 text-amber-300"
            )}>
              {state.backendMode === "connected" ? t.backendConnected : t.backendFallback}
            </div>
          </div>
          <div className="space-y-3">
            {[
              `${t.trackingCode} ${state.shipment.trackingCode}`,
              `${selectedOffer.name} • ${selectedOffer.price} MAD`,
              `${t.status}: ${state.shipment.status}`,
              `${t.connectedShipment}: ${state.shipment.id}`,
            ].map((item, idx) => (
              <div key={item} className="flex items-center justify-between rounded-2xl bg-black/30 p-4 text-sm text-neutral-300">
                <span>{item}</span>
                <span className="text-neutral-500">09:2{idx + 1}</span>
              </div>
            ))}
          </div>
          {error ? <div className="mt-4 rounded-2xl border border-amber-500/20 bg-amber-500/10 p-3 text-sm text-amber-200">{error}</div> : null}
        </div>
      </div>
    </>
  );

  const ShipmentsSection = () => (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <div className="rounded-[32px] border border-white/10 bg-neutral-950/80 p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <div className="text-2xl font-semibold text-white">{t.createShipment}</div>
            <div className="text-sm text-neutral-500">Create a shipment request from the web dashboard</div>
          </div>
          <button onClick={resetApp} className="rounded-2xl bg-neutral-900 px-4 py-2 text-sm text-neutral-300">{t.reset}</button>
        </div>

        <div className="space-y-3">
          {[
            [t.pickupAddress, "pickup"],
            [t.destination, "destination"],
            [t.weight, "weight"],
            [t.dimensions, "dimensions"],
            [t.value, "value"],
            [t.type, "type"],
          ].map(([label, key]) => (
            <label key={key} className="block rounded-3xl border border-white/10 bg-neutral-900/80 p-4">
              <div className="mb-2 text-xs uppercase tracking-[0.2em] text-neutral-500">{label}</div>
              <input
                value={state.form[key]}
                onChange={(e) => patchForm({ [key]: e.target.value })}
                className="w-full bg-transparent text-base text-white outline-none"
              />
            </label>
          ))}
        </div>

        <div className="mt-3 rounded-3xl border border-dashed border-white/15 bg-neutral-900/60 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-[#B6E214]/15 p-3 text-[#B6E214]"><Camera className="h-5 w-5" /></div>
            <div>
              <div className="font-medium text-white">{t.parcelPhoto}</div>
              <div className="text-sm text-neutral-500">3 angles for proof and claims</div>
            </div>
            <button onClick={() => patchForm({ photoUploaded: true })} className="ml-auto rounded-2xl bg-neutral-800 px-4 py-2 text-sm text-white">
              <Upload className="mr-2 inline h-4 w-4" />{t.upload}
            </button>
          </div>
        </div>

        <div className="mt-3 rounded-3xl border border-white/10 bg-neutral-900/80 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="font-medium text-white">{t.insurance}</div>
              <div className="text-sm text-neutral-500">{state.form.insured ? t.insured : t.noInsurance}</div>
            </div>
            <button
              onClick={() => patchForm({ insured: !state.form.insured })}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium",
                state.form.insured ? "bg-[#B6E214] text-black" : "bg-neutral-800 text-neutral-300"
              )}
            >
              {state.form.insured ? t.insured : t.noInsurance}
            </button>
          </div>
        </div>

        <button onClick={handleFindOffers} className="mt-5 flex w-full items-center justify-center gap-2 rounded-3xl bg-[#B6E214] px-4 py-4 font-semibold text-black">
          {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />} {t.findOffers}
        </button>
      </div>

      <div className="rounded-[32px] border border-white/10 bg-neutral-950/80 p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="text-2xl font-semibold text-white">{t.offersLive}</div>
            <div className="text-sm text-neutral-500">{loading ? t.loading : `${rankedOffers.length} live carriers available`}</div>
          </div>
          <div className="rounded-full bg-neutral-900 px-3 py-1 text-xs text-neutral-400">{t.save}</div>
        </div>

        <div className="space-y-4">
          {rankedOffers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} selected={state.selectedOfferId === offer.id} t={t} onSelect={(id) => patch({ selectedOfferId: id })} />
          ))}
        </div>

        <div className="mt-5 rounded-3xl border border-[#B6E214]/20 bg-[#B6E214]/10 p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-lg font-semibold text-white">{selectedOffer.name}</div>
              <div className="mt-1 text-sm text-neutral-400">
                {selectedOffer.pickupEta} {t.min} • {selectedOffer.etaMin}-{selectedOffer.etaMax} {selectedOffer.etaMax > 1 ? t.days : t.day}
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-[#B6E214]">{selectedOffer.price} MAD</div>
              <div className="text-xs text-neutral-500">TTC</div>
            </div>
          </div>
          <button onClick={handleChooseOffer} className="mt-4 w-full rounded-2xl bg-[#B6E214] px-4 py-3 font-semibold text-black">
            {loading ? <Loader2 className="mx-auto h-4 w-4 animate-spin" /> : `${t.choose} • ${selectedOffer.name}`}
          </button>
        </div>
      </div>
    </div>
  );

  const CarriersSection = () => (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
      <div className="rounded-[32px] border border-white/10 bg-neutral-950/80 p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="text-2xl font-semibold text-white">{t.carrierPortal}</div>
            <div className="text-sm text-neutral-500">{t.incomingRequests}</div>
          </div>
          <button className="rounded-2xl bg-[#B6E214] px-4 py-3 font-semibold text-black">{t.proposeOffer}</button>
        </div>
        <div className="space-y-4">
          {rankedOffers.map((offer) => (
            <div key={offer.id} className="rounded-3xl border border-white/10 bg-black/30 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-lg font-semibold text-white">{offer.name}</div>
                  <div className="mt-1 text-sm text-neutral-500">{state.form.pickup} → {state.form.destination}</div>
                </div>
                <div className="rounded-full bg-neutral-900 px-3 py-1 text-xs text-neutral-300">⭐ {offer.rating}</div>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                <div className="rounded-2xl bg-neutral-900 p-3 text-sm text-neutral-300">{offer.price} MAD TTC</div>
                <div className="rounded-2xl bg-neutral-900 p-3 text-sm text-neutral-300">{offer.pickupEta} {t.min}</div>
                <div className="rounded-2xl bg-neutral-900 p-3 text-sm text-neutral-300">{offer.etaMin}-{offer.etaMax} {offer.etaMax > 1 ? t.days : t.day}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[32px] border border-white/10 bg-neutral-950/80 p-6 shadow-xl">
        <div className="mb-4 text-2xl font-semibold text-white">{t.analytics}</div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-1">
          <MetricCard label={t.rateGrid} value="12" hint="Active pricing rules" icon={BarChart3} />
          <MetricCard label={t.routes} value="34" hint="Configured corridors" icon={MapPin} />
          <MetricCard label={t.premium} value="ON" hint="Sponsored listing active" icon={Truck} />
        </div>
      </div>
    </div>
  );

  const TrackingSection = () => (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
      <div className="rounded-[32px] border border-white/10 bg-neutral-950/80 p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-2xl font-semibold text-white">{t.tracking}</div>
            <div className="mt-1 text-sm text-neutral-500">{t.driverOnTheWay} • {state.shipment.driver.name}</div>
          </div>
          <button onClick={handleAdvanceTracking} className="rounded-2xl bg-[#B6E214] px-4 py-3 font-semibold text-black">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : t.nextStep}
          </button>
        </div>

        <div className="mt-5 h-72 rounded-[24px] bg-gradient-to-br from-neutral-800 to-neutral-950 p-5">
          <div className="flex items-center justify-between text-sm text-neutral-300">
            <span>{state.shipment.driver.name} • {state.shipment.driver.vehicle}</span>
            <span>ETA {state.shipment.driver.eta} {t.min}</span>
          </div>
          <div className="mt-8 flex h-44 items-center justify-center rounded-[20px] border border-dashed border-white/10 text-neutral-500">
            Live map • driver marker • pickup point • destination route
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-black/30 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">{t.trackingCode}</div>
            <div className="mt-2 text-lg font-semibold text-white">{state.shipment.trackingCode}</div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-black/30 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">{t.carrierCode}</div>
            <div className="mt-2 text-lg font-semibold text-white">{state.shipment.carrierCode || "—"}</div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-black/30 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">OTP</div>
            <div className="mt-2 inline-flex rounded-2xl bg-[#B6E214] px-4 py-2 text-lg font-bold text-black">{state.shipment.otp}</div>
          </div>
        </div>
      </div>

      <div className="rounded-[32px] border border-white/10 bg-neutral-950/80 p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-2xl font-semibold text-white">{t.timeline}</div>
          <div className="rounded-full bg-neutral-900 px-3 py-1 text-xs text-neutral-400">{t.status}: {state.shipment.status}</div>
        </div>
        <div className="space-y-5">
          {timelineBase.map((item, idx) => (
            <div key={item} className="flex items-start gap-4">
              <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-neutral-950">
                {idx < state.shipment.timelineIndex ? (
                  <CheckCircle2 className="h-4 w-4 text-[#B6E214]" />
                ) : (
                  <div className={cn("h-3 w-3 rounded-full", idx === state.shipment.timelineIndex ? "bg-[#B6E214]" : "bg-neutral-700")} />
                )}
              </div>
              <div>
                <div className={cn("font-medium", idx <= state.shipment.timelineIndex ? "text-white" : "text-neutral-500")}>{item}</div>
                <div className="text-sm text-neutral-500">09:{10 + idx * 3}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const MessagesSection = () => (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
      <div className="rounded-[32px] border border-white/10 bg-neutral-950/80 p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="text-2xl font-semibold text-white">{t.liveChat}</div>
            <div className="text-sm text-neutral-500">Traffic, delay, support and incidents</div>
          </div>
          <div className="rounded-full bg-neutral-900 px-3 py-1 text-xs text-neutral-400">Live</div>
        </div>
        <div className="space-y-3">
          {state.messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "max-w-[80%] rounded-3xl px-4 py-3 text-sm",
                message.from === "driver" || message.from === "support"
                  ? "bg-neutral-900 text-neutral-200"
                  : "ml-auto bg-[#B6E214] text-black"
              )}
            >
              <div>{message.text}</div>
              <div className={cn("mt-1 text-[11px]", message.from === "driver" || message.from === "support" ? "text-neutral-500" : "text-black/60")}>
                {message.time}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-3xl border border-white/10 bg-black/30 p-4">
          <div className="mb-3 text-sm font-medium text-white">{t.quickMessages}</div>
          <div className="flex flex-wrap gap-2 text-xs">
            {quickMessages.map((msg) => (
              <button key={msg} className="rounded-full bg-neutral-900 px-3 py-2 text-neutral-300">
                {msg}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-[32px] border border-white/10 bg-neutral-950/80 p-6 shadow-xl">
        <div className="mb-4 text-2xl font-semibold text-white">{t.claimCenter}</div>
        <div className="grid gap-4">
          <div className="rounded-3xl border border-white/10 bg-black/30 p-4">
            <div className="mb-2 text-xs uppercase tracking-[0.2em] text-neutral-500">{t.claimType}</div>
            <select
              value={state.claimType}
              onChange={(e) => patch({ claimType: Number(e.target.value) })}
              className="w-full rounded-2xl bg-neutral-900 px-4 py-3 text-white outline-none"
            >
              {issues.map((issue, idx) => (
                <option key={issue} value={idx} className="bg-neutral-900">
                  {issue}
                </option>
              ))}
            </select>
          </div>
          <div className="rounded-3xl border border-dashed border-white/15 bg-black/30 p-5 text-sm text-neutral-500">
            Photo / evidence upload area
          </div>
          <button onClick={handleSubmitClaim} className="rounded-3xl bg-[#B6E214] px-4 py-4 font-semibold text-black">
            {loading ? <Loader2 className="mx-auto h-4 w-4 animate-spin" /> : t.submit}
          </button>
        </div>

        <div className="mt-6 space-y-3">
          {state.shipment.claims.length ? state.shipment.claims.map((claim) => (
            <div key={claim.id} className="rounded-2xl bg-black/30 p-4 text-sm text-neutral-300">
              <div className="font-medium text-white">{claim.type}</div>
              <div className="mt-1 text-neutral-500">{claim.createdAt}</div>
            </div>
          )) : <div className="rounded-2xl bg-black/30 p-4 text-sm text-neutral-500">{t.noClaims}</div>}
        </div>
      </div>
    </div>
  );

  const ProfileSection = () => (
    <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <div className="rounded-[32px] border border-white/10 bg-neutral-950/80 p-6 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#B6E214] text-2xl font-bold text-black">AN</div>
          <div>
            <div className="text-2xl font-semibold text-white">Adnane Najmi</div>
            <div className="mt-1 flex items-center gap-2 text-sm text-neutral-400">
              <ShieldCheck className="h-4 w-4 text-[#B6E214]" /> {t.kyc}
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-3">
          <div className="rounded-2xl bg-black/30 p-4 text-sm text-neutral-300">{t.language}: {state.lang.toUpperCase()}</div>
          <div className="rounded-2xl bg-black/30 p-4 text-sm text-neutral-300">Wallet: **** 2290</div>
          <div className="rounded-2xl bg-black/30 p-4 text-sm text-neutral-300">{t.security}: {t.verified}</div>
        </div>
      </div>

      <div className="rounded-[32px] border border-white/10 bg-neutral-950/80 p-6 shadow-xl">
        <div className="mb-5 text-2xl font-semibold text-white">Ops & Trust</div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <MetricCard label="Driver" value={state.shipment.driver.name} icon={User} hint={t.driverOnTheWay} />
          <MetricCard label="Carrier" value={selectedOffer.name} icon={Truck} hint={selectedOffer.premium ? t.premium : t.verified} />
          <MetricCard label={t.claim} value={state.shipment.claims.length} icon={FileWarning} hint={t.supportCenter} />
        </div>
        <div className="mt-6 grid gap-3">
          {[
            "CIN uploaded",
            "Selfie verified",
            "Vehicle registration uploaded",
            "Vehicle photo approved",
            "Trust score 92/100",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-4 text-sm text-neutral-300">
              <CheckCircle2 className="h-4 w-4 text-[#B6E214]" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSection = () => {
    if (state.section === "shipments") return <ShipmentsSection />;
    if (state.section === "carriers") return <CarriersSection />;
    if (state.section === "tracking") return <TrackingSection />;
    if (state.section === "messages") return <MessagesSection />;
    if (state.section === "profile") return <ProfileSection />;
    return <DashboardSection />;
  };

  return (
    <div dir={rtl ? "rtl" : "ltr"} className="min-h-screen bg-[radial-gradient(circle_at_top,#181818_0%,#080808_40%,#000_100%)] text-neutral-200">
      <div className="flex min-h-screen">
        <aside className="hidden w-[290px] border-r border-white/10 bg-black/70 p-6 backdrop-blur xl:block">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B6E214] text-xl font-black text-black">A</div>
            <div>
              <div className="text-lg font-bold text-white">{t.brand}</div>
              <div className="text-sm text-neutral-500">{t.webApp}</div>
            </div>
          </div>

          <div className="mt-8 space-y-2">
            {sidebar.map((item) => (
              <SidebarItem
                key={item.id}
                active={state.section === item.id}
                icon={item.icon}
                label={item.label}
                onClick={() => patch({ section: item.id })}
              />
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-white/10 bg-neutral-950/70 p-5">
            <div className="mb-3 text-sm font-semibold text-white">{t.persistent}</div>
            <div className="space-y-2 text-sm text-neutral-400">
              <div>{t.status}: {state.shipment.status}</div>
              <div>{t.trackingCode}: {state.shipment.trackingCode}</div>
              <div>{t.claim}: {state.shipment.claims.length}</div>
            </div>
          </div>

          <div className="mt-auto pt-8">
            <button className="flex w-full items-center gap-3 rounded-2xl bg-neutral-900 px-4 py-3 text-neutral-300">
              <LogOut className="h-5 w-5" /> Logout
            </button>
          </div>
        </aside>

        <main className="flex-1 p-4 md:p-6 xl:p-8">
          <header className="mb-6 flex flex-col gap-4 rounded-[32px] border border-white/10 bg-black/40 p-5 backdrop-blur md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm text-neutral-500">{t.brand}</div>
              <h1 className="mt-1 text-3xl font-bold text-white">{t.tagline}</h1>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {[["FR", "fr"], ["EN", "en"], ["AR", "ar"]].map(([label, value]) => (
                <button
                  key={value}
                  onClick={() => patch({ lang: value })}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium",
                    state.lang === value ? "bg-[#B6E214] text-black" : "bg-neutral-900 text-neutral-300"
                  )}
                >
                  <Languages className="mr-2 inline h-4 w-4" />{label}
                </button>
              ))}
              <button onClick={connectToBackend} className="rounded-full bg-neutral-900 px-4 py-2 text-sm text-neutral-300">
                {loading ? <Loader2 className="mr-2 inline h-4 w-4 animate-spin" /> : <Bell className="mr-2 inline h-4 w-4" />}
                API
              </button>
              <button onClick={resetApp} className="rounded-full bg-neutral-900 px-4 py-2 text-sm text-neutral-300">
                {t.reset}
              </button>
              <button className="rounded-full bg-neutral-900 px-4 py-2 text-sm text-neutral-300">
                <Settings className="mr-2 inline h-4 w-4" />{t.settings}
              </button>
            </div>
          </header>

          {renderSection()}
        </main>
      </div>
    </div>
  );
}
