import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  ImageBackground,
  Linking,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { isSupabaseConfigured, supabase } from "./src/lib/supabase";

const initialTrainers = [
  {
    id: "t1",
    name: "Anna Weber",
    location: "Berlin",
    address: "Prenzlauer Allee 125, 10409 Berlin",
    phone: "+49 30 12345670",
    email: "anna@pfotenfokus.de",
    website: "https://www.pfotenfokus.de",
    serviceAreaKm: 20,
    verified: true,
    experienceYears: 9,
    bio:
      "Ich arbeite mit positiver Verstaerkung und klaren Trainingsplaenen. Fokus: alltagstaugliche Signale und entspannte Hund-Mensch-Beziehungen.",
    trainingFormats: ["Einzeltraining", "Gruppentraining", "Online-Coaching", "Hausbesuch"],
    pricePerSession: 55,
    qualifications: ["Zert. Hundetrainerin", "Verhaltensberatung", "Welpentraining"],
    specialties: ["Leinenfuehrigkeit", "Rueckruf", "Angsthund"],
    services: [
      {
        id: "s11",
        title: "Welpengrundkurs",
        duration: "60 Min",
        price: 49,
        description: "Grundlagen fuer den sicheren Start: Bindung, Rueckruf, Alltag."
      },
      {
        id: "s12",
        title: "Einzelcoaching Leinenfuehrigkeit",
        duration: "75 Min",
        price: 69,
        description: "Praxisorientiertes Training fuer entspannte Spaziergaenge."
      },
      {
        id: "s13",
        title: "Intensivpaket Rueckruf (4 Termine)",
        duration: "4 x 60 Min",
        price: 220,
        description: "Strukturierter Plan mit Hausaufgaben und Feedback."
      }
    ],
    contentOffers: ["Videokurs Welpentraining", "PDF Guide Rueckruf"],
    rating: 4.8,
    reviews: [
      { id: "r1", author: "Lena", rating: 5, comment: "Sehr klar und effektiv.", date: "12.02.2026" },
      { id: "r2", author: "Tom", rating: 4, comment: "Gute Struktur und Tipps.", date: "21.01.2026" }
    ],
    slots: [
      { id: "sl_t1_1", startsAt: "2026-03-03T10:00:00", classKey: "einzel", mode: "Einzel", capacity: 1, price: 55 },
      { id: "sl_t1_2", startsAt: "2026-03-04T15:30:00", classKey: "gruppe", mode: "Gruppe", capacity: 6, price: 45 },
      {
        id: "sl_t1_3",
        startsAt: "2026-03-06T09:30:00",
        classKey: "toleranz",
        mode: "Gruppe",
        capacity: 4,
        price: 59
      },
      { id: "sl_t1_4", startsAt: "2026-03-08T11:00:00", classKey: "einzel", mode: "Einzel", capacity: 1, price: 69 }
    ]
  },
  {
    id: "t2",
    name: "Marco Klein",
    location: "Hamburg",
    address: "Langenhorner Chaussee 10, 22335 Hamburg",
    phone: "+49 40 22334455",
    email: "kontakt@marcohundecoach.de",
    website: "https://www.marcohundecoach.de",
    serviceAreaKm: 25,
    verified: true,
    experienceYears: 12,
    bio:
      "Ich begleite Hunde mit herausforderndem Verhalten, besonders bei Impulskontrolle und Stressmanagement. Ziel ist ein sicherer, ruhiger Alltag.",
    trainingFormats: ["Einzeltraining", "Verhaltensanalyse", "Hausbesuch"],
    pricePerSession: 60,
    qualifications: ["IHK Ausbilder", "Problemhund Training"],
    specialties: ["Aggression", "Impulskontrolle", "Alltagstraining"],
    services: [
      {
        id: "s21",
        title: "Erstanalyse Problemverhalten",
        duration: "90 Min",
        price: 89,
        description: "Detaillierte Analyse mit Trainingsplan fuer die ersten 14 Tage."
      },
      {
        id: "s22",
        title: "Alltagstraining Plus",
        duration: "60 Min",
        price: 65,
        description: "Praxis in realen Alltagssituationen mit Fortschrittsprotokoll."
      }
    ],
    contentOffers: ["Online Q&A", "Live Webinar"],
    rating: 4.6,
    reviews: [
      {
        id: "r3",
        author: "Nina",
        rating: 5,
        comment: "Super fuer schwierige Faelle.",
        date: "05.02.2026"
      }
    ],
    slots: [
      {
        id: "sl_t2_1",
        startsAt: "2026-03-02T12:30:00",
        classKey: "aggression",
        mode: "Einzel",
        capacity: 1,
        price: 89
      },
      {
        id: "sl_t2_2",
        startsAt: "2026-03-05T16:00:00",
        classKey: "toleranz",
        mode: "Gruppe",
        capacity: 4,
        price: 65
      },
      { id: "sl_t2_3", startsAt: "2026-03-09T10:00:00", classKey: "einzel", mode: "Einzel", capacity: 1, price: 75 }
    ]
  },
  {
    id: "t3",
    name: "Sophie Hartmann",
    location: "Muenchen",
    address: "Lindwurmstrasse 93, 80337 Muenchen",
    phone: "+49 89 99887766",
    email: "info@clicker-sophie.de",
    website: "https://www.clicker-sophie.de",
    serviceAreaKm: 15,
    verified: false,
    experienceYears: 6,
    bio:
      "Spezialisiert auf markerbasiertes Training, Junghunde und Mehrhundehaushalte. Mein Ansatz ist klar strukturiert und individuell pro Team.",
    trainingFormats: ["Einzeltraining", "Gruppentraining", "Online-Coaching"],
    pricePerSession: 70,
    qualifications: ["Tierpsychologie", "Clicker Expertin"],
    specialties: ["Junghund", "Clicker", "Mehrhundehaushalt"],
    services: [
      {
        id: "s31",
        title: "Clicker Basics",
        duration: "60 Min",
        price: 59,
        description: "Technik, Timing und Transfer in den Alltag."
      },
      {
        id: "s32",
        title: "Junghunde Orientierungskurs",
        duration: "75 Min",
        price: 74,
        description: "Impulskontrolle, Frusttoleranz und Signale in Ablenkung."
      }
    ],
    contentOffers: ["Mini Kurs Clicker Start", "Trainingsplan Template"],
    rating: 4.9,
    reviews: [
      {
        id: "r4",
        author: "Ali",
        rating: 5,
        comment: "Unser Hund hat schnell gelernt.",
        date: "20.02.2026"
      }
    ],
    slots: [
      { id: "sl_t3_1", startsAt: "2026-03-04T09:00:00", classKey: "welpen", mode: "Gruppe", capacity: 8, price: 55 },
      { id: "sl_t3_2", startsAt: "2026-03-07T13:00:00", classKey: "gruppe", mode: "Gruppe", capacity: 6, price: 62 },
      { id: "sl_t3_3", startsAt: "2026-03-10T17:30:00", classKey: "einzel", mode: "Einzel", capacity: 1, price: 70 }
    ]
  }
];

const initialBookings = [
  {
    id: "b_demo_1",
    trainerId: "t1",
    trainerName: "Anna Weber",
    ownerName: "Mara Schulz",
    ownerEmail: "mara@example.com",
    ownerUserId: "demo_owner_mara",
    dogName: "Balu",
    goal: "Leinenfuehrigkeit in der Stadt",
    slotId: "sl_t1_2",
    slotStartsAt: "2026-03-04T15:30:00",
    slotClassKey: "gruppe",
    slotLabel: "Gruppenstunde",
    slotMode: "Gruppe",
    slotCapacity: 6,
    price: 45,
    paymentMethod: "stripe",
    rated: false,
    status: "Anfrage"
  },
  {
    id: "b_demo_2",
    trainerId: "t1",
    trainerName: "Anna Weber",
    ownerName: "Jonas Meier",
    ownerEmail: "jonas@example.com",
    ownerUserId: "demo_owner_jonas",
    dogName: "Luna",
    goal: "Ruhige Hundebegegnungen",
    slotId: "sl_t1_2",
    slotStartsAt: "2026-03-04T15:30:00",
    slotClassKey: "gruppe",
    slotLabel: "Gruppenstunde",
    slotMode: "Gruppe",
    slotCapacity: 6,
    price: 45,
    paymentMethod: "paypal",
    rated: false,
    status: "Bestaetigt"
  },
  {
    id: "b_demo_3",
    trainerId: "t1",
    trainerName: "Anna Weber",
    ownerName: "Svenja Koch",
    ownerEmail: "svenja@example.com",
    ownerUserId: "demo_owner_svenja",
    dogName: "Nero",
    goal: "Toleranztraining in Gruppe",
    slotId: "sl_t1_3",
    slotStartsAt: "2026-03-06T09:30:00",
    slotClassKey: "toleranz",
    slotLabel: "Toleranztraining",
    slotMode: "Gruppe",
    slotCapacity: 4,
    price: 59,
    paymentMethod: "stripe",
    rated: false,
    status: "Anfrage"
  },
  {
    id: "b_demo_4",
    trainerId: "t1",
    trainerName: "Anna Weber",
    ownerName: "Lena Fricke",
    ownerEmail: "lena@example.com",
    ownerUserId: "demo_owner_lena",
    dogName: "Kalle",
    goal: "Einzelstunde Rueckruf",
    slotId: "sl_t1_4",
    slotStartsAt: "2026-03-08T11:00:00",
    slotClassKey: "einzel",
    slotLabel: "Einzelstunde",
    slotMode: "Einzel",
    slotCapacity: 1,
    price: 69,
    paymentMethod: "stripe",
    rated: false,
    status: "Bestaetigt"
  },
  {
    id: "b_demo_5",
    trainerId: "t2",
    trainerName: "Marco Klein",
    ownerName: "Timo Adler",
    ownerEmail: "timo@example.com",
    ownerUserId: "demo_owner_timo",
    dogName: "Rex",
    goal: "Aggressionscoaching im Alltag",
    slotId: "sl_t2_1",
    slotStartsAt: "2026-03-02T12:30:00",
    slotClassKey: "aggression",
    slotLabel: "Aggressionscoaching",
    slotMode: "Einzel",
    slotCapacity: 1,
    price: 89,
    paymentMethod: "paypal",
    rated: false,
    status: "Anfrage"
  },
  {
    id: "b_demo_6",
    trainerId: "t2",
    trainerName: "Marco Klein",
    ownerName: "Nora Blum",
    ownerEmail: "nora@example.com",
    ownerUserId: "demo_owner_nora",
    dogName: "Yuki",
    goal: "Toleranztraining fuer Begegnungen",
    slotId: "sl_t2_2",
    slotStartsAt: "2026-03-05T16:00:00",
    slotClassKey: "toleranz",
    slotLabel: "Toleranztraining",
    slotMode: "Gruppe",
    slotCapacity: 4,
    price: 65,
    paymentMethod: "stripe",
    rated: false,
    status: "Abgelehnt"
  }
];

const initialOwnerNotifications = [
  {
    id: "n_demo_1",
    ownerUserId: "demo_owner_jonas",
    bookingId: "b_demo_2",
    title: "Anfrage bestaetigt",
    message: "Dein Termin bei Anna Weber am 04.03.2026 um 15:30 Uhr wurde bestaetigt.",
    channels: ["In-App", "E-Mail (simuliert)"],
    createdAt: "2026-03-01T09:00:00"
  },
  {
    id: "n_demo_2",
    ownerUserId: "demo_owner_nora",
    bookingId: "b_demo_6",
    title: "Anfrage storniert",
    message: "Deine Anfrage bei Marco Klein wurde storniert/abgelehnt. Bitte waehle einen anderen Slot.",
    channels: ["In-App", "E-Mail (simuliert)"],
    createdAt: "2026-03-01T10:15:00"
  }
];

const ROLE_OWNER = "owner";
const ROLE_TRAINER = "trainer";

const roleOptions = [
  { key: ROLE_OWNER, label: "Hundehalter" },
  { key: ROLE_TRAINER, label: "Hundetrainer" }
];

const roleLabel = (role) => (role === ROLE_TRAINER ? "Hundetrainer" : "Hundehalter");

const slotClassCatalog = [
  {
    key: "einzel",
    label: "Einzelstunde",
    mode: "Einzel",
    defaultCapacity: 1,
    description: "Individuelles 1:1 Training"
  },
  {
    key: "gruppe",
    label: "Gruppenstunde",
    mode: "Gruppe",
    defaultCapacity: 6,
    description: "Training in kleiner Gruppe"
  },
  {
    key: "aggression",
    label: "Aggressionscoaching",
    mode: "Einzel",
    defaultCapacity: 1,
    description: "Spezialcoaching fuer reaktive Hunde"
  },
  {
    key: "toleranz",
    label: "Toleranztraining",
    mode: "Gruppe",
    defaultCapacity: 4,
    description: "Kontrollierte Begegnungstrainings"
  },
  {
    key: "welpen",
    label: "Welpenkurs",
    mode: "Gruppe",
    defaultCapacity: 8,
    description: "Sozialisierung und Grundlagen"
  }
];

const TIME_WHEEL_ITEM_HEIGHT = 44;
const TIME_WHEEL_VISIBLE_ROWS = 5;
const HERO_BANNER = require("./dawn-paws-hub-main/src/assets/hero-banner.png");

const DAWN_THEME = {
  bg: "#ECE5D8",
  card: "#F5EDDF",
  cardSoft: "#EFE6D7",
  text: "#25362C",
  textMuted: "#6B7D72",
  primary: "#2F6A4E",
  primarySoft: "#E4ECE0",
  border: "#D2C6B2",
  sunrise: "#D69937",
  destructive: "#B53D3D"
};

const toDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatDateDE = (dateInput) => {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (!date || Number.isNaN(date.getTime())) {
    return "";
  }
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(date);
};

const formatDateTimeDE = (dateInput) => {
  if (typeof dateInput === "string" && dateInput.includes(".") && dateInput.includes(":")) {
    return dateInput;
  }
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (!date || Number.isNaN(date.getTime())) {
    return String(dateInput || "");
  }
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(date);
};

const formatWeekdayDE = (dateInput) => {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (!date || Number.isNaN(date.getTime())) {
    return "";
  }
  return new Intl.DateTimeFormat("de-DE", { weekday: "short" }).format(date);
};

const formatMonthYearDE = (dateInput) => {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (!date || Number.isNaN(date.getTime())) {
    return "";
  }
  return new Intl.DateTimeFormat("de-DE", {
    month: "long",
    year: "numeric"
  }).format(date);
};

const toTwoDigits = (value) => String(value).padStart(2, "0");

const parseTimeString = (timeValue) => {
  const [hourRaw, minuteRaw] = String(timeValue || "").split(":");
  const hour = Number(hourRaw);
  const minute = Number(minuteRaw);
  return {
    hour: Number.isInteger(hour) && hour >= 0 && hour <= 23 ? hour : 8,
    minute: Number.isInteger(minute) && minute >= 0 && minute <= 59 ? minute : 0
  };
};

const slotPriceFactorByClass = {
  einzel: 1,
  gruppe: 0.85,
  aggression: 1.45,
  toleranz: 1.2,
  welpen: 0.9
};

const getSuggestedSlotPrice = (basePrice, classKey) => {
  const numericBase = Number(basePrice);
  const safeBase = Number.isNaN(numericBase) ? 60 : numericBase;
  const factor = slotPriceFactorByClass[classKey] || 1;
  return Math.max(10, Math.round(safeBase * factor));
};

const getFeedBadgeStyle = (type) => {
  if (type === "Veterinaeramt News") {
    return { container: "sunrise", text: "light" };
  }
  if (type === "Zertifizierung") {
    return { container: "earth", text: "light" };
  }
  if (type === "B2B Angebot") {
    return { container: "primary", text: "light" };
  }
  return { container: "primary", text: "light" };
};

function App() {
  const [activeTab, setActiveTab] = useState("start");
  const [searchCity, setSearchCity] = useState("");
  const [searchGoal, setSearchGoal] = useState("");
  const [selectedTrainerId, setSelectedTrainerId] = useState(null);
  const [trainers, setTrainers] = useState(initialTrainers);
  const [paymentMethod, setPaymentMethod] = useState("stripe");
  const [bookings, setBookings] = useState(initialBookings);
  const [ownerNotifications, setOwnerNotifications] = useState(initialOwnerNotifications);
  const [reviewBookingId, setReviewBookingId] = useState(null);
  const [reviewRating, setReviewRating] = useState("5");
  const [reviewComment, setReviewComment] = useState("");

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(ROLE_OWNER);
  const [authMode, setAuthMode] = useState("register");
  const [authRole, setAuthRole] = useState(ROLE_OWNER);
  const [authTrainerProfileId, setAuthTrainerProfileId] = useState("");
  const [authLoading, setAuthLoading] = useState(true);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [ownerProfile, setOwnerProfile] = useState({
    ownerName: "",
    city: "",
    dogName: "",
    dogBreed: "",
    dogAge: "",
    goal: ""
  });
  const [slotClasses, setSlotClasses] = useState(slotClassCatalog);
  const [selectedCalendarDateKey, setSelectedCalendarDateKey] = useState(toDateKey(new Date()));
  const [calendarBaseDate] = useState(() => new Date());
  const [calendarMonthOffset, setCalendarMonthOffset] = useState(0);
  const [quickSlotDraft, setQuickSlotDraft] = useState({
    time: "08:00",
    classKey: "einzel",
    capacity: "1",
    price: "60"
  });
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);
  const [timeWheelHour, setTimeWheelHour] = useState(8);
  const [timeWheelMinute, setTimeWheelMinute] = useState(0);
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [newCategoryDraft, setNewCategoryDraft] = useState({
    label: "",
    mode: "Gruppe",
    defaultCapacity: "6"
  });
  const [quickEditSlotId, setQuickEditSlotId] = useState(null);
  const [quickEditDraft, setQuickEditDraft] = useState({
    capacity: "",
    price: ""
  });
  const [isSlotDetailEditOpen, setIsSlotDetailEditOpen] = useState(false);
  const [slotDetailEditId, setSlotDetailEditId] = useState(null);
  const [slotDetailDraft, setSlotDetailDraft] = useState({
    dateKey: "",
    time: "08:00",
    classKey: "einzel",
    capacity: "1",
    price: ""
  });
  const [isTrainerProfileEditing, setIsTrainerProfileEditing] = useState(false);
  const [trainerProfileDraft, setTrainerProfileDraft] = useState(null);
  const hourWheelRef = useRef(null);
  const minuteWheelRef = useRef(null);

  const linkedTrainerId = useMemo(() => {
    if (!currentUser) {
      return null;
    }
    const metadataTrainerId = currentUser.user_metadata?.trainer_profile_id || null;
    if (metadataTrainerId) {
      return metadataTrainerId;
    }
    const email = currentUser.email?.toLowerCase();
    if (!email) {
      return null;
    }
    const emailMatchTrainer = trainers.find((trainer) => trainer.email?.toLowerCase() === email);
    return emailMatchTrainer?.id || null;
  }, [currentUser, trainers]);

  const linkedTrainer = useMemo(
    () => trainers.find((trainer) => trainer.id === linkedTrainerId) || null,
    [trainers, linkedTrainerId]
  );

  const trainerBookings = useMemo(() => {
    if (!linkedTrainerId) {
      return [];
    }
    return bookings.filter((booking) => booking.trainerId === linkedTrainerId);
  }, [bookings, linkedTrainerId]);

  const ownerBookings = useMemo(() => {
    if (!currentUser?.id) {
      return [];
    }
    return bookings.filter((booking) => booking.ownerUserId === currentUser.id);
  }, [bookings, currentUser]);

  const currentOwnerNotifications = useMemo(() => {
    if (!currentUser?.id) {
      return [];
    }
    return ownerNotifications
      .filter((notification) => notification.ownerUserId === currentUser.id)
      .slice()
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [ownerNotifications, currentUser]);

  const slotClassMap = useMemo(() => {
    return slotClasses.reduce((acc, item) => {
      acc[item.key] = item;
      return acc;
    }, {});
  }, [slotClasses]);

  const suggestPriceByClassKey = (classKey) =>
    String(getSuggestedSlotPrice(linkedTrainer?.pricePerSession || 60, classKey));

  const hourOptions = useMemo(() => Array.from({ length: 24 }, (_, value) => value), []);
  const minuteOptions = useMemo(() => Array.from({ length: 60 }, (_, value) => value), []);

  const calendarMonthOptions = useMemo(() => {
    return Array.from({ length: 37 }).map((_, index) => {
      const monthDate = new Date(calendarBaseDate.getFullYear(), calendarBaseDate.getMonth() + index, 1);
      return {
        offset: index,
        monthLabel: formatMonthYearDE(monthDate)
      };
    });
  }, [calendarBaseDate]);

  const calendarDateOptions = useMemo(() => {
    const selectedMonthDate = new Date(
      calendarBaseDate.getFullYear(),
      calendarBaseDate.getMonth() + calendarMonthOffset,
      1
    );
    const todayDateKey = toDateKey(calendarBaseDate);
    const daysInMonth = new Date(
      selectedMonthDate.getFullYear(),
      selectedMonthDate.getMonth() + 1,
      0
    ).getDate();

    return Array.from({ length: daysInMonth })
      .map((_, dayIndex) => {
        const date = new Date(selectedMonthDate.getFullYear(), selectedMonthDate.getMonth(), dayIndex + 1);
        const dateKey = toDateKey(date);
        if (dateKey < todayDateKey) {
          return null;
        }
        return {
          dateKey,
          dayLabel: formatWeekdayDE(date),
          dateLabel: formatDateDE(date)
        };
      })
      .filter(Boolean);
  }, [calendarBaseDate, calendarMonthOffset]);

  useEffect(() => {
    if (calendarDateOptions.length === 0) {
      return;
    }
    const hasSelectedDate = calendarDateOptions.some((option) => option.dateKey === selectedCalendarDateKey);
    if (!hasSelectedDate) {
      setSelectedCalendarDateKey(calendarDateOptions[0].dateKey);
    }
  }, [calendarDateOptions, selectedCalendarDateKey]);

  useEffect(() => {
    if (!linkedTrainer) {
      return;
    }
    setQuickSlotDraft((prev) => ({
      ...prev,
      price: suggestPriceByClassKey(prev.classKey)
    }));
  }, [linkedTrainerId]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }

    let isMounted = true;

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!isMounted) {
          return;
        }
        if (error) {
          setAuthError(error.message);
        }
        const user = data?.session?.user ?? null;
        const nextRole = user?.user_metadata?.role === ROLE_TRAINER ? ROLE_TRAINER : ROLE_OWNER;
        setCurrentUser(user);
        setUserRole(nextRole);
        setIsAuthenticated(Boolean(user));
      })
      .catch((error) => {
        if (!isMounted) {
          return;
        }
        setAuthError(error.message || "Session konnte nicht geladen werden.");
      })
      .finally(() => {
        if (!isMounted) {
          return;
        }
        setAuthLoading(false);
      });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user ?? null;
      const nextRole = user?.user_metadata?.role === ROLE_TRAINER ? ROLE_TRAINER : ROLE_OWNER;
      setCurrentUser(user);
      setUserRole(nextRole);
      setIsAuthenticated(Boolean(user));
      setAuthLoading(false);
    });

    return () => {
      isMounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!currentUser) {
      return;
    }
    const resolvedName =
      currentUser.user_metadata?.full_name || currentUser.user_metadata?.name || currentUser.email || "";
    setOwnerProfile((prev) => ({
      ...prev,
      ownerName: prev.ownerName || resolvedName
    }));
  }, [currentUser]);

  const tabs = isAuthenticated
    ? userRole === ROLE_TRAINER
      ? [
          { key: "start", label: "Start" },
          { key: "dashboard", label: "Dashboard" },
          { key: "profil", label: "Trainerprofil" }
        ]
      : [
          { key: "start", label: "Start" },
          { key: "finden", label: "Trainer finden" },
          { key: "profil", label: "Mein Profil" },
          { key: "termine", label: "Buchungen" }
        ]
    : [
        { key: "start", label: "Start" },
        { key: "auth", label: "Anmelden" }
      ];

  useEffect(() => {
    if (!isAuthenticated) {
      if (activeTab !== "start" && activeTab !== "auth") {
        setActiveTab("start");
      }
      return;
    }

    if (activeTab === "auth") {
      setActiveTab(userRole === ROLE_TRAINER ? "dashboard" : "finden");
      return;
    }

    if (userRole === ROLE_TRAINER) {
      if (activeTab === "finden" || activeTab === "trainerDetail" || activeTab === "termine") {
        setActiveTab("dashboard");
      }
      return;
    }

    if (activeTab === "dashboard") {
      setActiveTab("finden");
    }
  }, [activeTab, isAuthenticated, userRole]);

  const filteredTrainers = useMemo(() => {
    return trainers.filter((trainer) => {
      const cityHit =
        searchCity.trim().length === 0 ||
        trainer.location.toLowerCase().includes(searchCity.trim().toLowerCase());
      const serviceText = (trainer.services || [])
        .map((service) => `${service.title} ${service.description}`)
        .join(" ");
      const goalText = [
        ...trainer.specialties,
        ...trainer.contentOffers,
        ...trainer.qualifications,
        ...(trainer.trainingFormats || []),
        trainer.bio || "",
        serviceText
      ].join(" ");
      const goalHit =
        searchGoal.trim().length === 0 ||
        goalText.toLowerCase().includes(searchGoal.trim().toLowerCase());
      return cityHit && goalHit;
    });
  }, [searchCity, searchGoal, trainers]);

  const selectedTrainer = trainers.find((trainer) => trainer.id === selectedTrainerId) || null;

  const updateProfile = (field, value) => {
    setOwnerProfile((prev) => ({ ...prev, [field]: value }));
  };

  const updateAuthForm = (field, value) => {
    setAuthForm((prev) => ({ ...prev, [field]: value }));
  };

  const openTrainerDetail = (trainerId) => {
    setSelectedTrainerId(trainerId);
    setActiveTab("trainerDetail");
  };

  const openExternalUrl = async (url) => {
    if (!url) {
      Alert.alert("Kein Link", "Fuer diesen Trainer ist kein Link hinterlegt.");
      return;
    }
    const supported = await Linking.canOpenURL(url);
    if (!supported) {
      Alert.alert("Link nicht verfuegbar", "Der Link konnte auf diesem Geraet nicht geoeffnet werden.");
      return;
    }
    await Linking.openURL(url);
  };

  const openPhoneDialer = async (phone) => {
    const dialTarget = `tel:${String(phone || "").replace(/\s+/g, "")}`;
    const supported = await Linking.canOpenURL(dialTarget);
    if (!supported) {
      Alert.alert("Anruf nicht moeglich", "Telefonfunktion ist auf diesem Geraet nicht verfuegbar.");
      return;
    }
    await Linking.openURL(dialTarget);
  };

  const openEmailClient = async (email) => {
    const mailTarget = `mailto:${email}`;
    const supported = await Linking.canOpenURL(mailTarget);
    if (!supported) {
      Alert.alert("E-Mail nicht moeglich", "E-Mail-Client ist auf diesem Geraet nicht verfuegbar.");
      return;
    }
    await Linking.openURL(mailTarget);
  };

  const requireAuth = (nextTab) => {
    if (isAuthenticated) {
      return true;
    }
    Alert.alert("Login erforderlich", "Bitte registrieren oder anmelden.");
    setActiveTab(nextTab || "auth");
    return false;
  };

  const handleRegister = async () => {
    if (!isSupabaseConfigured || !supabase) {
      Alert.alert("Supabase fehlt", "Bitte .env mit Supabase-Werten konfigurieren.");
      return;
    }

    const name = authForm.name.trim();
    const email = authForm.email.trim().toLowerCase();
    const password = authForm.password.trim();
    if (!name || !email || !password) {
      Alert.alert("Fehlende Daten", "Bitte Name, E-Mail und Passwort ausfuellen.");
      return;
    }
    if (authRole === ROLE_TRAINER && !authTrainerProfileId) {
      Alert.alert("Trainerprofil fehlt", "Bitte waehle ein Trainerprofil fuer dein Konto.");
      return;
    }

    setAuthSubmitting(true);
    setAuthError("");
    let data;
    let error;
    try {
      const response = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            role: authRole,
            trainer_profile_id: authRole === ROLE_TRAINER ? authTrainerProfileId : null
          }
        }
      });
      data = response.data;
      error = response.error;
    } catch (caughtError) {
      setAuthSubmitting(false);
      setAuthError(caughtError.message || "Unbekannter Registrierungsfehler");
      Alert.alert("Registrierung fehlgeschlagen", caughtError.message || "Unbekannter Fehler");
      return;
    }
    setAuthSubmitting(false);

    if (error) {
      setAuthError(error.message);
      Alert.alert("Registrierung fehlgeschlagen", error.message);
      return;
    }

    setAuthForm({ name: "", email: "", password: "" });
    setAuthRole(ROLE_OWNER);
    setAuthTrainerProfileId("");

    if (!data.session) {
      Alert.alert(
        "Fast geschafft",
        "Bitte pruefe deine E-Mails und bestaetige die Registrierung. Danach anmelden."
      );
      setAuthMode("login");
      setActiveTab("auth");
      return;
    }

    setUserRole(authRole);
    setActiveTab(authRole === ROLE_TRAINER ? "dashboard" : "finden");
  };

  const handleLogin = async () => {
    if (!isSupabaseConfigured || !supabase) {
      Alert.alert("Supabase fehlt", "Bitte .env mit Supabase-Werten konfigurieren.");
      return;
    }

    const email = authForm.email.trim().toLowerCase();
    const password = authForm.password.trim();
    if (!email || !password) {
      Alert.alert("Fehlende Daten", "Bitte E-Mail und Passwort ausfuellen.");
      return;
    }

    setAuthSubmitting(true);
    setAuthError("");
    let error;
    let signedInUser = null;
    try {
      const response = await supabase.auth.signInWithPassword({ email, password });
      error = response.error;
      signedInUser = response.data?.user || null;
    } catch (caughtError) {
      setAuthSubmitting(false);
      setAuthError(caughtError.message || "Unbekannter Loginfehler");
      Alert.alert("Login fehlgeschlagen", caughtError.message || "Unbekannter Fehler");
      return;
    }
    setAuthSubmitting(false);
    if (error) {
      setAuthError(error.message);
      Alert.alert("Login fehlgeschlagen", error.message);
      return;
    }

    setAuthForm({ name: "", email: "", password: "" });
    const nextRole = signedInUser?.user_metadata?.role === ROLE_TRAINER ? ROLE_TRAINER : ROLE_OWNER;
    setUserRole(nextRole);
    setActiveTab(nextRole === ROLE_TRAINER ? "dashboard" : "finden");
  };

  const logout = async () => {
    if (!supabase) {
      setCurrentUser(null);
      setIsAuthenticated(false);
      setUserRole(ROLE_OWNER);
      setActiveTab("start");
      return;
    }
    await supabase.auth.signOut();
    setUserRole(ROLE_OWNER);
    setActiveTab("start");
  };

  const bookSlot = (trainer, slot) => {
    if (!requireAuth("auth")) {
      return;
    }
    if (userRole !== ROLE_OWNER) {
      Alert.alert("Nur fuer Hundehalter", "Nur Hundehalter koennen Trainingsslots buchen.");
      return;
    }

    if (!ownerProfile.ownerName || !ownerProfile.dogName) {
      Alert.alert("Profil unvollstaendig", "Bitte Name und Hundename im Profil ausfuellen.");
      return;
    }

    const activeSlotBookings = bookings.filter(
      (booking) =>
        booking.trainerId === trainer.id &&
        booking.slotId === slot.id &&
        booking.status !== "Abgelehnt"
    );
    const ownDuplicate = activeSlotBookings.some((booking) => booking.ownerUserId === currentUser?.id);
    if (ownDuplicate) {
      Alert.alert("Bereits gebucht", "Du hast diesen Slot bereits angefragt/gebucht.");
      return;
    }

    if (slot.mode === "Einzel" && activeSlotBookings.length > 0) {
      Alert.alert("Slot belegt", "Dieser Einzel-Slot ist bereits belegt.");
      return;
    }

    if (activeSlotBookings.length >= slot.capacity) {
      Alert.alert("Slot voll", "Dieser Slot ist bereits ausgebucht.");
      return;
    }

    const slotClass = slotClassMap[slot.classKey];

    const newBooking = {
      id: `b_${Date.now()}`,
      trainerId: trainer.id,
      trainerName: trainer.name,
      ownerName: ownerProfile.ownerName,
      ownerEmail: currentUser?.email || "",
      ownerUserId: currentUser?.id || "",
      dogName: ownerProfile.dogName,
      goal: ownerProfile.goal || "Allgemeines Training",
      slotId: slot.id,
      slotStartsAt: slot.startsAt,
      slotClassKey: slot.classKey,
      slotLabel: slotClass?.label || "Training",
      slotMode: slot.mode,
      slotCapacity: slot.capacity,
      price: slot.price || trainer.pricePerSession,
      paymentMethod,
      rated: false,
      status: "Anfrage"
    };

    setBookings((prev) => [newBooking, ...prev]);
    if (newBooking.ownerUserId) {
      setOwnerNotifications((prev) => [
        {
          id: `n_${Date.now()}_${newBooking.id}`,
          ownerUserId: newBooking.ownerUserId,
          bookingId: newBooking.id,
          title: "Anfrage eingegangen",
          message: `Deine Anfrage bei ${trainer.name} wurde uebermittelt und wird geprueft.`,
          channels: ["In-App"],
          createdAt: new Date().toISOString()
        },
        ...prev
      ]);
    }
    Alert.alert(
      "Buchung erfolgreich",
      `${trainer.name} am ${formatDateTimeDE(slot.startsAt)} wurde angefragt. Zahlung: ${paymentMethod.toUpperCase()}`
    );
    setActiveTab("termine");
  };

  const submitReview = () => {
    const rating = Number(reviewRating);
    if (!reviewBookingId) {
      Alert.alert("Keine Buchung ausgewaehlt", "Waehle zuerst einen Termin aus.");
      return;
    }
    if (Number.isNaN(rating) || rating < 1 || rating > 5) {
      Alert.alert("Ungueltige Bewertung", "Nutze eine Zahl von 1 bis 5.");
      return;
    }

    const booking = bookings.find((entry) => entry.id === reviewBookingId);
    if (!booking) {
      Alert.alert("Buchung nicht gefunden", "Bitte erneut versuchen.");
      return;
    }

    setTrainers((prev) =>
      prev.map((trainer) => {
        if (trainer.id !== booking.trainerId) {
          return trainer;
        }
        const nextReviews = [
          ...trainer.reviews,
          {
            id: `r_${Date.now()}`,
            author: booking.ownerName || "Anonym",
            rating,
            comment: reviewComment.trim() || "Ohne Kommentar",
            date: formatDateDE(new Date())
          }
        ];
        const sum = nextReviews.reduce((acc, item) => acc + item.rating, 0);
        const avg = Number((sum / nextReviews.length).toFixed(1));
        return { ...trainer, reviews: nextReviews, rating: avg };
      })
    );

    setBookings((prev) =>
      prev.map((entry) => (entry.id === reviewBookingId ? { ...entry, rated: true } : entry))
    );

    setReviewBookingId(null);
    setReviewRating("5");
    setReviewComment("");
    Alert.alert("Danke", "Deine Bewertung wurde gespeichert.");
  };

  const parsePositiveInteger = (value, fallbackValue) => {
    const parsed = Number(String(value || "").replace(/[^0-9]/g, ""));
    if (Number.isNaN(parsed) || parsed <= 0) {
      return fallbackValue;
    }
    return parsed;
  };

  const parseMoneyValue = (value, fallbackValue) => {
    const parsed = Number(String(value || "").replace(",", ".").replace(/[^0-9.]/g, ""));
    if (Number.isNaN(parsed) || parsed <= 0) {
      return fallbackValue;
    }
    return Number(parsed.toFixed(2));
  };

  const createOwnerNotification = (booking, nextStatus) => {
    if (!booking?.ownerUserId) {
      return;
    }
    const notificationByStatus = {
      Bestaetigt: {
        title: "Anfrage bestaetigt",
        message: `Dein Termin am ${formatDateTimeDE(booking.slotStartsAt)} wurde bestaetigt.`
      },
      Abgelehnt: {
        title: "Anfrage storniert",
        message: `Deine Anfrage fuer ${formatDateTimeDE(booking.slotStartsAt)} wurde storniert/abgelehnt.`
      },
      Erledigt: {
        title: "Termin abgeschlossen",
        message: `Dein Termin am ${formatDateTimeDE(booking.slotStartsAt)} wurde als erledigt markiert.`
      }
    };
    const payload = notificationByStatus[nextStatus];
    if (!payload) {
      return;
    }
    setOwnerNotifications((prev) => [
      {
        id: `n_${Date.now()}_${booking.id}`,
        ownerUserId: booking.ownerUserId,
        bookingId: booking.id,
        title: payload.title,
        message: `${booking.trainerName}: ${payload.message}`,
        channels: ["In-App", "E-Mail (simuliert)"],
        createdAt: new Date().toISOString()
      },
      ...prev
    ]);
  };

  const updateBookingStatus = (bookingId, nextStatus) => {
    const targetBooking = bookings.find((booking) => booking.id === bookingId);
    if (!targetBooking) {
      Alert.alert("Buchung nicht gefunden", "Bitte Ansicht neu laden und erneut versuchen.");
      return;
    }

    setBookings((prev) =>
      prev.map((booking) => (booking.id === bookingId ? { ...booking, status: nextStatus } : booking))
    );
    createOwnerNotification(targetBooking, nextStatus);

    Alert.alert(
      "Status aktualisiert",
      `${targetBooking.ownerName} wurde informiert (In-App + E-Mail simuliert).`
    );
  };

  const getSlotBookingCount = (trainerId, slotId) =>
    bookings.filter(
      (booking) => booking.trainerId === trainerId && booking.slotId === slotId && booking.status !== "Abgelehnt"
    ).length;

  const getSlotBookings = (trainerId, slotId) =>
    bookings.filter(
      (booking) => booking.trainerId === trainerId && booking.slotId === slotId && booking.status !== "Abgelehnt"
    );

  const startQuickEditSlot = (slot) => {
    setQuickEditSlotId(slot.id);
    setQuickEditDraft({
      capacity: String(slot.capacity || 1),
      price: String(slot.price || linkedTrainer?.pricePerSession || 60)
    });
  };

  const cancelQuickEditSlot = () => {
    setQuickEditSlotId(null);
    setQuickEditDraft({ capacity: "", price: "" });
  };

  const applySlotPatch = (slotId, updater) => {
    if (!linkedTrainerId) {
      return;
    }
    setTrainers((prev) =>
      prev.map((trainer) =>
        trainer.id === linkedTrainerId
          ? {
              ...trainer,
              slots: trainer.slots
                .map((slot) => (slot.id === slotId ? updater(slot) : slot))
                .sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt))
            }
          : trainer
      )
    );
  };

  const updateBookingSlotMeta = (slotId, nextSlot) => {
    const slotClass = slotClassMap[nextSlot.classKey];
    setBookings((prev) =>
      prev.map((booking) =>
        booking.trainerId === linkedTrainerId && booking.slotId === slotId
          ? {
              ...booking,
              slotStartsAt: nextSlot.startsAt,
              slotClassKey: nextSlot.classKey,
              slotLabel: slotClass?.label || "Training",
              slotMode: nextSlot.mode,
              slotCapacity: nextSlot.capacity,
              price: nextSlot.price
            }
          : booking
      )
    );
  };

  const saveQuickEditSlot = (slot) => {
    if (!linkedTrainerId) {
      return;
    }
    const bookedCount = getSlotBookingCount(linkedTrainerId, slot.id);
    const nextCapacity =
      slot.mode === "Einzel" ? 1 : parsePositiveInteger(quickEditDraft.capacity, slot.capacity || 1);
    if (nextCapacity < bookedCount) {
      Alert.alert(
        "Kapazitaet zu klein",
        `Aktuell sind ${bookedCount} Teilnehmer gebucht. Die Kapazitaet muss mindestens ${bookedCount} sein.`
      );
      return;
    }
    const nextPrice = parseMoneyValue(quickEditDraft.price, slot.price || linkedTrainer?.pricePerSession || 60);
    const nextSlot = {
      ...slot,
      capacity: nextCapacity,
      price: nextPrice
    };
    applySlotPatch(slot.id, () => nextSlot);
    updateBookingSlotMeta(slot.id, nextSlot);
    cancelQuickEditSlot();
    Alert.alert("Gespeichert", "Quick-Edit wurde uebernommen.");
  };

  const openSlotDetailEdit = (slot) => {
    const startsAtDate = new Date(slot.startsAt);
    const parsed = parseTimeString(
      Number.isNaN(startsAtDate.getTime())
        ? String(slot.startsAt).slice(11, 16)
        : `${toTwoDigits(startsAtDate.getHours())}:${toTwoDigits(startsAtDate.getMinutes())}`
    );
    const dateKey = Number.isNaN(startsAtDate.getTime())
      ? String(slot.startsAt).slice(0, 10)
      : toDateKey(startsAtDate);
    setSlotDetailEditId(slot.id);
    setSlotDetailDraft({
      dateKey,
      time: `${toTwoDigits(parsed.hour)}:${toTwoDigits(parsed.minute)}`,
      classKey: slot.classKey,
      capacity: String(slot.capacity || 1),
      price: String(slot.price || linkedTrainer?.pricePerSession || 60)
    });
    setIsSlotDetailEditOpen(true);
  };

  const closeSlotDetailEdit = () => {
    setIsSlotDetailEditOpen(false);
    setSlotDetailEditId(null);
  };

  const saveSlotDetailEdit = () => {
    if (!linkedTrainerId || !slotDetailEditId) {
      return;
    }
    const editingSlot = linkedTrainer?.slots.find((slot) => slot.id === slotDetailEditId);
    if (!editingSlot) {
      Alert.alert("Slot nicht gefunden", "Bitte erneut versuchen.");
      return;
    }
    const slotClass = slotClassMap[slotDetailDraft.classKey];
    if (!slotClass) {
      Alert.alert("Kategorie fehlt", "Bitte eine gueltige Kategorie waehlen.");
      return;
    }
    if (!slotDetailDraft.dateKey || !slotDetailDraft.time) {
      Alert.alert("Fehlende Daten", "Datum und Uhrzeit sind erforderlich.");
      return;
    }
    if (!/^([01]\d|2[0-3]):([0-5]\d)$/.test(slotDetailDraft.time)) {
      Alert.alert("Ungueltige Uhrzeit", "Bitte Uhrzeit im Format HH:MM verwenden.");
      return;
    }
    const nextStartsAt = `${slotDetailDraft.dateKey}T${slotDetailDraft.time}:00`;
    const duplicate = linkedTrainer?.slots.some(
      (slot) => slot.id !== slotDetailEditId && slot.startsAt === nextStartsAt && slot.classKey === slotDetailDraft.classKey
    );
    if (duplicate) {
      Alert.alert("Doppelter Slot", "Es existiert bereits ein Slot mit Datum, Uhrzeit und Kategorie.");
      return;
    }

    const bookedCount = getSlotBookingCount(linkedTrainerId, slotDetailEditId);
    const nextCapacity =
      slotClass.mode === "Einzel" ? 1 : parsePositiveInteger(slotDetailDraft.capacity, editingSlot.capacity || 1);
    if (nextCapacity < bookedCount) {
      Alert.alert(
        "Kapazitaet zu klein",
        `Aktuell sind ${bookedCount} Teilnehmer gebucht. Die Kapazitaet muss mindestens ${bookedCount} sein.`
      );
      return;
    }
    const nextPrice = parseMoneyValue(slotDetailDraft.price, editingSlot.price || linkedTrainer?.pricePerSession || 60);

    const nextSlot = {
      ...editingSlot,
      startsAt: nextStartsAt,
      classKey: slotClass.key,
      mode: slotClass.mode,
      capacity: nextCapacity,
      price: nextPrice
    };
    applySlotPatch(slotDetailEditId, () => nextSlot);
    updateBookingSlotMeta(slotDetailEditId, nextSlot);
    setSelectedCalendarDateKey(slotDetailDraft.dateKey);
    closeSlotDetailEdit();
    Alert.alert("Gespeichert", "Kursdaten wurden aktualisiert.");
  };

  const syncTimeWheel = (timeValue) => {
    const parsed = parseTimeString(timeValue);
    setTimeWheelHour(parsed.hour);
    setTimeWheelMinute(parsed.minute);
    return parsed;
  };

  const openTimeWheel = () => {
    const parsed = syncTimeWheel(quickSlotDraft.time);
    setIsTimePickerOpen(true);
    setTimeout(() => {
      hourWheelRef.current?.scrollTo?.({
        y: parsed.hour * TIME_WHEEL_ITEM_HEIGHT,
        animated: false
      });
      minuteWheelRef.current?.scrollTo?.({
        y: parsed.minute * TIME_WHEEL_ITEM_HEIGHT,
        animated: false
      });
    }, 80);
  };

  const closeTimeWheel = () => {
    setIsTimePickerOpen(false);
  };

  const saveTimeWheel = () => {
    setQuickSlotDraft((prev) => ({
      ...prev,
      time: `${toTwoDigits(timeWheelHour)}:${toTwoDigits(timeWheelMinute)}`
    }));
    setIsTimePickerOpen(false);
  };

  const onHourWheelScrollEnd = (event) => {
    const rawIndex = Math.round(event.nativeEvent.contentOffset.y / TIME_WHEEL_ITEM_HEIGHT);
    const nextHour = Math.min(23, Math.max(0, rawIndex));
    setTimeWheelHour(nextHour);
    hourWheelRef.current?.scrollTo?.({
      y: nextHour * TIME_WHEEL_ITEM_HEIGHT,
      animated: true
    });
  };

  const onMinuteWheelScrollEnd = (event) => {
    const rawIndex = Math.round(event.nativeEvent.contentOffset.y / TIME_WHEEL_ITEM_HEIGHT);
    const nextMinute = Math.min(59, Math.max(0, rawIndex));
    setTimeWheelMinute(nextMinute);
    minuteWheelRef.current?.scrollTo?.({
      y: nextMinute * TIME_WHEEL_ITEM_HEIGHT,
      animated: true
    });
  };

  const jumpToCalendarDate = (dateKey) => {
    const targetDate = new Date(`${dateKey}T12:00:00`);
    if (Number.isNaN(targetDate.getTime())) {
      return;
    }
    const monthDelta =
      (targetDate.getFullYear() - calendarBaseDate.getFullYear()) * 12 +
      (targetDate.getMonth() - calendarBaseDate.getMonth());
    const normalizedOffset = Math.max(0, Math.min(36, monthDelta));
    setCalendarMonthOffset(normalizedOffset);
    setSelectedCalendarDateKey(dateKey);
  };

  const startAddCategory = () => {
    setIsAddCategoryOpen(true);
    setNewCategoryDraft({
      label: "",
      mode: "Gruppe",
      defaultCapacity: "6"
    });
  };

  const cancelAddCategory = () => {
    setIsAddCategoryOpen(false);
    setNewCategoryDraft({
      label: "",
      mode: "Gruppe",
      defaultCapacity: "6"
    });
  };

  const saveNewCategory = () => {
    const label = newCategoryDraft.label.trim();
    if (!label) {
      Alert.alert("Name fehlt", "Bitte einen Namen fuer die neue Kategorie eintragen.");
      return;
    }

    const normalizedBaseKey = label
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "") || "kategorie";

    const existingKeys = new Set(slotClasses.map((item) => item.key));
    let nextKey = normalizedBaseKey;
    let suffix = 2;
    while (existingKeys.has(nextKey)) {
      nextKey = `${normalizedBaseKey}_${suffix}`;
      suffix += 1;
    }

    const mode = newCategoryDraft.mode === "Einzel" ? "Einzel" : "Gruppe";
    const draftCapacity = parsePositiveInteger(newCategoryDraft.defaultCapacity, 6);
    const defaultCapacity =
      mode === "Einzel" ? 1 : Math.max(1, draftCapacity);

    const newCategory = {
      key: nextKey,
      label,
      mode,
      defaultCapacity,
      description: "Eigene Kategorie"
    };

    setSlotClasses((prev) => [...prev, newCategory]);
    setQuickSlotDraft((prev) => ({
      ...prev,
      classKey: newCategory.key,
      capacity: String(newCategory.mode === "Einzel" ? 1 : newCategory.defaultCapacity),
      price: suggestPriceByClassKey(newCategory.key)
    }));
    setIsAddCategoryOpen(false);
    Alert.alert("Kategorie hinzugefuegt", `"${label}" wurde zu den Slot-Kategorien hinzugefuegt.`);
  };

  const addTrainerSlot = () => {
    if (!linkedTrainerId) {
      Alert.alert("Kein Trainerprofil", "Bitte zuerst dein Trainerprofil verknuepfen.");
      return;
    }

    if (!selectedCalendarDateKey || !quickSlotDraft.time || !quickSlotDraft.classKey) {
      Alert.alert("Fehlende Angaben", "Bitte Datum, Uhrzeit und Slot-Kategorie waehlen.");
      return;
    }

    const selectedClass = slotClassMap[quickSlotDraft.classKey];
    if (!selectedClass) {
      Alert.alert("Kategorie fehlt", "Bitte eine gueltige Slot-Kategorie auswaehlen.");
      return;
    }
    const startsAt = `${selectedCalendarDateKey}T${quickSlotDraft.time}:00`;
    const capacity =
      selectedClass.mode === "Einzel"
        ? 1
        : Math.max(1, parsePositiveInteger(quickSlotDraft.capacity, selectedClass.defaultCapacity));
    const parsedSlotPrice = Number(String(quickSlotDraft.price || "").replace(",", "."));
    const slotPrice =
      Number.isNaN(parsedSlotPrice) || parsedSlotPrice <= 0
        ? getSuggestedSlotPrice(linkedTrainer?.pricePerSession || 60, selectedClass.key)
        : Number(parsedSlotPrice.toFixed(2));
    const slotId = `sl_${linkedTrainerId}_${Date.now()}`;
    const duplicate = linkedTrainer?.slots?.some((slot) => slot.startsAt === startsAt && slot.classKey === selectedClass.key);
    if (duplicate) {
      Alert.alert("Bereits vorhanden", "Dieser Slot existiert bereits.");
      return;
    }

    setTrainers((prev) =>
      prev.map((trainer) =>
        trainer.id === linkedTrainerId
          ? {
              ...trainer,
              slots: [
                ...trainer.slots,
                {
                  id: slotId,
                  startsAt,
                  classKey: selectedClass.key,
                  mode: selectedClass.mode,
                  capacity,
                  price: slotPrice
                }
              ].sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt))
            }
          : trainer
      )
    );
    setQuickSlotDraft((prev) => ({
      ...prev,
      capacity: String(selectedClass.mode === "Einzel" ? 1 : prev.capacity),
      price: suggestPriceByClassKey(selectedClass.key)
    }));
  };

  const removeTrainerSlot = (slotIdToRemove) => {
    if (!linkedTrainerId) {
      return;
    }

    const slotToRemove = linkedTrainer?.slots.find((slot) => slot.id === slotIdToRemove);
    const impactedBookings = bookings.filter(
      (booking) => booking.trainerId === linkedTrainerId && booking.slotId === slotIdToRemove && booking.status !== "Abgelehnt"
    );

    setTrainers((prev) =>
      prev.map((trainer) =>
        trainer.id === linkedTrainerId
          ? { ...trainer, slots: trainer.slots.filter((slot) => slot.id !== slotIdToRemove) }
          : trainer
      )
    );

    if (impactedBookings.length > 0) {
      setBookings((prev) =>
        prev.map((booking) =>
          booking.trainerId === linkedTrainerId && booking.slotId === slotIdToRemove
            ? { ...booking, status: "Abgelehnt" }
            : booking
        )
      );
      setOwnerNotifications((prev) => [
        ...impactedBookings.map((booking) => ({
          id: `n_${Date.now()}_${booking.id}`,
          ownerUserId: booking.ownerUserId,
          bookingId: booking.id,
          title: "Slot entfernt",
          message: `${booking.trainerName}: Der Slot am ${formatDateTimeDE(
            booking.slotStartsAt
          )} wurde entfernt. Bitte buche einen anderen Termin.`,
          channels: ["In-App", "E-Mail (simuliert)"],
          createdAt: new Date().toISOString()
        })),
        ...prev
      ]);
    }

    if (quickEditSlotId === slotIdToRemove) {
      cancelQuickEditSlot();
    }
    if (slotDetailEditId === slotIdToRemove) {
      closeSlotDetailEdit();
    }

    Alert.alert(
      "Slot entfernt",
      impactedBookings.length > 0
        ? `${impactedBookings.length} betroffene Buchung(en) wurden storniert und die Halter informiert.`
        : `${slotToRemove ? "Der Slot wurde entfernt." : "Der Termin wurde entfernt."}`
    );
  };

  const startTrainerProfileEdit = () => {
    if (!linkedTrainer) {
      return;
    }
    setTrainerProfileDraft({
      name: linkedTrainer.name,
      address: linkedTrainer.address,
      phone: linkedTrainer.phone,
      email: linkedTrainer.email,
      website: linkedTrainer.website,
      bio: linkedTrainer.bio,
      specialties: linkedTrainer.specialties.join(", "),
      trainingFormats: linkedTrainer.trainingFormats.join(", ")
    });
    setIsTrainerProfileEditing(true);
  };

  const cancelTrainerProfileEdit = () => {
    setIsTrainerProfileEditing(false);
    setTrainerProfileDraft(null);
  };

  const updateTrainerDraft = (field, value) => {
    setTrainerProfileDraft((prev) => ({ ...prev, [field]: value }));
  };

  const saveTrainerProfileEdit = () => {
    if (!linkedTrainerId || !trainerProfileDraft) {
      return;
    }

    const specialties = trainerProfileDraft.specialties
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const trainingFormats = trainerProfileDraft.trainingFormats
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    setTrainers((prev) =>
      prev.map((trainer) =>
        trainer.id === linkedTrainerId
          ? {
              ...trainer,
              name: trainerProfileDraft.name.trim() || trainer.name,
              address: trainerProfileDraft.address.trim(),
              phone: trainerProfileDraft.phone.trim(),
              email: trainerProfileDraft.email.trim().toLowerCase(),
              website: trainerProfileDraft.website.trim(),
              bio: trainerProfileDraft.bio.trim(),
              specialties: specialties.length ? specialties : trainer.specialties,
              trainingFormats: trainingFormats.length ? trainingFormats : trainer.trainingFormats
            }
          : trainer
      )
    );

    setIsTrainerProfileEditing(false);
    setTrainerProfileDraft(null);
    Alert.alert("Gespeichert", "Dein Trainerprofil wurde aktualisiert.");
  };

  const saveTrainerLink = async (trainerId) => {
    if (!supabase || !currentUser) {
      return;
    }
    const { data, error } = await supabase.auth.updateUser({
      data: {
        ...currentUser.user_metadata,
        role: ROLE_TRAINER,
        trainer_profile_id: trainerId
      }
    });
    if (error) {
      Alert.alert("Verknuepfung fehlgeschlagen", error.message);
      return;
    }
    setCurrentUser(data.user);
    setUserRole(ROLE_TRAINER);
    Alert.alert("Erfolgreich", "Trainerprofil wurde verknuepft.");
  };

  const renderTrainerStartFeed = () => {
    const trainerRegion = linkedTrainer?.location || "deiner Region";
    const trainerFeedItems = [
      {
        id: "feed_1",
        type: "Weiterbildung",
        title: "Masterclass: Stresssignale und Deeskalation",
        source: "Akademie fuer Hundeverhalten",
        date: "18.03.2026",
        url: "https://www.ibh-hundeschulen.de/"
      },
      {
        id: "feed_2",
        type: "Veterinaeramt News",
        title: `Hinweise zu Auflagen und Dokumentation in ${trainerRegion}`,
        source: `Veterinaeramt ${trainerRegion}`,
        date: "01.03.2026",
        url: "https://www.bmel.de/"
      },
      {
        id: "feed_3",
        type: "Zertifizierung",
        title: "Vorbereitungskurs auf den §11-Sachkundenachweis",
        source: "IHK Bildungszentrum",
        date: "24.03.2026",
        url: "https://www.ihk.de/"
      },
      {
        id: "feed_4",
        type: "B2B Angebot",
        title: "Kooperationsprogramm mit Tierarztpraxen",
        source: "Praxisnetz Hund & Halter",
        date: "laufend",
        url: "https://www.fachtierarzt-netzwerk.de/"
      }
    ];

    return (
      <View>
        <ImageBackground source={HERO_BANNER} style={styles.trainerHeroBanner} imageStyle={styles.trainerHeroBannerImage}>
          <View style={styles.trainerHeroOverlay}>
            <Text style={styles.heroPillLabel}>B2B Feed</Text>
            <Text style={styles.trainerHeroTitle}>Guten Morgen, Hundetrainer!</Text>
            <Text style={styles.trainerHeroText}>
              Weiterbildung, amtliche Hinweise und Zertifizierungen fuer {trainerRegion}.
            </Text>
          </View>
        </ImageBackground>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Schnellzugriff</Text>
          <View style={styles.quickAccessRow}>
            <TouchableOpacity style={styles.quickAccessButton} onPress={() => setActiveTab("dashboard")} activeOpacity={0.85}>
              <Text style={styles.quickAccessButtonText}>Kalender</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAccessButton} onPress={() => setActiveTab("profil")} activeOpacity={0.85}>
              <Text style={styles.quickAccessButtonText}>Profil pflegen</Text>
            </TouchableOpacity>
          </View>
        </View>

        {trainerFeedItems.map((item) => {
          const badgeStyle = getFeedBadgeStyle(item.type);
          const badgeContainerStyle =
            badgeStyle.container === "sunrise"
              ? styles.feedBadgeSunrise
              : badgeStyle.container === "earth"
                ? styles.feedBadgeEarth
                : styles.feedBadgePrimary;
          return (
            <View key={item.id} style={styles.feedCard}>
              <View style={styles.rowBetween}>
                <View style={[styles.feedBadgePill, badgeContainerStyle]}>
                  <Text style={styles.feedBadgeText}>{item.type}</Text>
                </View>
                <Text style={styles.feedDate}>{item.date}</Text>
              </View>
              <Text style={styles.feedTitle}>{item.title}</Text>
              <Text style={styles.cardBody}>Quelle: {item.source}</Text>
              <TouchableOpacity style={styles.feedCtaButton} onPress={() => openExternalUrl(item.url)} activeOpacity={0.85}>
                <Text style={styles.feedCtaButtonText}>Mehr erfahren →</Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    );
  };

  const renderPublicStart = () => {
    const showTrainerFeed = isAuthenticated && userRole === ROLE_TRAINER;
    return (
      <View>
        {showTrainerFeed ? (
          renderTrainerStartFeed()
        ) : (
          <View>
            <Text style={styles.sectionTitle}>Willkommen bei HundeTrainer</Text>
            <Text style={styles.sectionHint}>
              Trainer finden, Sessions buchen und den Fortschritt deines Hundes besser steuern.
            </Text>

            <ImageBackground source={HERO_BANNER} style={styles.publicHeroBanner} imageStyle={styles.publicHeroBannerImage}>
              <View style={styles.publicHeroOverlay}>
                <Text style={styles.heroPillLabel}>Dawn Paws Hub</Text>
                <Text style={styles.heroTitle}>Finde den passenden Hundetrainer in deiner Naehe.</Text>
                <Text style={styles.heroBannerText}>
                  Transparent, schnell und mit echten Bewertungen aus absolvierten Sessions.
                </Text>
              </View>
            </ImageBackground>

            <View style={styles.heroCard}>
              <Text style={styles.cardTitle}>Starte jetzt in 2 Minuten</Text>
              <Text style={styles.cardBody}>Registriere dich als Hundehalter oder Hundetrainer und leg direkt los.</Text>
              {!isAuthenticated ? (
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={() => {
                    setAuthMode("register");
                    setActiveTab("auth");
                  }}
                  activeOpacity={0.85}
                >
                  <Text style={styles.primaryButtonText}>Jetzt registrieren</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={() => setActiveTab(userRole === ROLE_TRAINER ? "dashboard" : "finden")}
                  activeOpacity={0.85}
                >
                  <Text style={styles.primaryButtonText}>
                    {userRole === ROLE_TRAINER ? "Zu meinem Dashboard" : "Zu den Trainern"}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}

        {!isSupabaseConfigured ? (
          <View style={styles.warningCard}>
            <Text style={styles.warningTitle}>Supabase noch nicht konfiguriert</Text>
            <Text style={styles.cardBody}>
              Lege eine .env an und setze EXPO_PUBLIC_SUPABASE_URL und EXPO_PUBLIC_SUPABASE_ANON_KEY.
            </Text>
          </View>
        ) : null}
      </View>
    );
  };

  const renderAuth = () => (
    <View>
      <Text style={styles.sectionTitle}>{authMode === "register" ? "Registrieren" : "Anmelden"}</Text>
      <Text style={styles.sectionHint}>Registrierung und Login laufen jetzt ueber Supabase Auth.</Text>

      {authMode === "register" ? (
        <View style={styles.roleSelector}>
          {roleOptions.map((option) => (
            <TouchableOpacity
              key={option.key}
              style={[styles.roleChip, authRole === option.key ? styles.roleChipActive : null]}
              onPress={() => {
                setAuthRole(option.key);
                if (option.key !== ROLE_TRAINER) {
                  setAuthTrainerProfileId("");
                }
              }}
              activeOpacity={0.85}
            >
              <Text style={authRole === option.key ? styles.roleChipTextActive : styles.roleChipText}>
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : null}

      <View style={styles.statusCard}>
        <Text style={styles.cardBody}>Supabase konfiguriert: {isSupabaseConfigured ? "Ja" : "Nein"}</Text>
        <Text style={styles.cardBody}>
          Session-Status: {authLoading ? "Pruefung laeuft..." : "Bereit"}
        </Text>
        <Text style={styles.cardBody}>
          Konto-Typ: {authMode === "register" ? roleLabel(authRole) : "aus bestehendem Konto"}
        </Text>
      </View>

      {authError ? (
        <View style={styles.warningCard}>
          <Text style={styles.warningTitle}>Auth-Fehler</Text>
          <Text style={styles.cardBody}>{authError}</Text>
        </View>
      ) : null}

      {authMode === "register" ? (
        <View>
          <TextInput
            style={styles.input}
            value={authForm.name}
            onChangeText={(value) => updateAuthForm("name", value)}
            placeholder="Name"
            placeholderTextColor="#777"
          />
          {authRole === ROLE_TRAINER ? (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Trainerprofil waehlen</Text>
              <Text style={styles.cardBody}>
                Dieses Profil wird mit deinem Konto verbunden und im Dashboard verwaltet.
              </Text>
              <View style={styles.rowWrap}>
                {trainers.map((trainer) => (
                  <TouchableOpacity
                    key={trainer.id}
                    style={[
                      styles.selectionChip,
                      authTrainerProfileId === trainer.id ? styles.selectionChipActive : null
                    ]}
                    onPress={() => setAuthTrainerProfileId(trainer.id)}
                    activeOpacity={0.85}
                  >
                    <Text
                      style={
                        authTrainerProfileId === trainer.id
                          ? styles.selectionChipTextActive
                          : styles.selectionChipText
                      }
                    >
                      {trainer.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ) : null}
        </View>
      ) : null}

      <TextInput
        style={styles.input}
        value={authForm.email}
        onChangeText={(value) => updateAuthForm("email", value)}
        placeholder="E-Mail"
        placeholderTextColor="#777"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        value={authForm.password}
        onChangeText={(value) => updateAuthForm("password", value)}
        placeholder="Passwort"
        placeholderTextColor="#777"
        secureTextEntry
      />

      <TouchableOpacity
        style={[styles.primaryButton, (!isSupabaseConfigured || authSubmitting) && styles.buttonDisabled]}
        onPress={authMode === "register" ? handleRegister : handleLogin}
        disabled={!isSupabaseConfigured || authSubmitting}
        activeOpacity={0.85}
      >
        <Text style={styles.primaryButtonText}>
          {authSubmitting ? "Bitte warten..." : authMode === "register" ? "Konto erstellen" : "Einloggen"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => setAuthMode((prev) => (prev === "register" ? "login" : "register"))}
        activeOpacity={0.85}
      >
        <Text style={styles.secondaryButtonText}>
          {authMode === "register" ? "Schon ein Konto? Anmelden" : "Noch kein Konto? Registrieren"}
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderAuthRequiredCard = (title, text) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardBody}>{text}</Text>
      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => {
          setAuthMode("register");
          setActiveTab("auth");
        }}
        activeOpacity={0.85}
      >
        <Text style={styles.primaryButtonText}>Zur Registrierung</Text>
      </TouchableOpacity>
    </View>
  );

  const renderTrainerFinder = () => {
    if (!isAuthenticated) {
      return renderAuthRequiredCard(
        "Trainerbereich geschuetzt",
        "Bitte erst registrieren oder anmelden, um Trainer zu buchen."
      );
    }
    if (userRole !== ROLE_OWNER) {
      return renderAuthRequiredCard(
        "Bereich fuer Hundehalter",
        "Die Trainersuche ist nur fuer Hundehalter vorgesehen."
      );
    }

    return (
      <View>
        <Text style={styles.sectionTitle}>Trainer Suche</Text>
        <Text style={styles.sectionHint}>Suche nach Standort und Ziel. Beispiel: Berlin + Rueckruf.</Text>

        <TextInput
          style={styles.input}
          value={searchCity}
          onChangeText={setSearchCity}
          placeholder="Standort (z. B. Berlin)"
          placeholderTextColor="#777"
        />
        <TextInput
          style={styles.input}
          value={searchGoal}
          onChangeText={setSearchGoal}
          placeholder="Trainingsziel (z. B. Leinenfuehrigkeit)"
          placeholderTextColor="#777"
        />

        {filteredTrainers.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Keine Trainer gefunden</Text>
            <Text style={styles.cardBody}>Passe Standort oder Suchziel an.</Text>
          </View>
        ) : null}

        {filteredTrainers.map((trainer) => (
          <TouchableOpacity
            key={trainer.id}
            style={styles.card}
            onPress={() => openTrainerDetail(trainer.id)}
            activeOpacity={0.85}
          >
            <View style={styles.rowBetween}>
              <Text style={styles.cardTitle}>{trainer.name}</Text>
              <Text style={styles.rating}>★ {trainer.rating}</Text>
            </View>
              <Text style={styles.cardBody}>
                {trainer.location} | ab {trainer.pricePerSession} EUR (je nach Angebot)
              </Text>
            <Text style={styles.cardBody}>
              {trainer.verified ? "Verifiziert" : "Nicht verifiziert"} | {trainer.experienceYears} Jahre Erfahrung
            </Text>
            <Text style={styles.tags}>{trainer.specialties.join(" | ")}</Text>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => openTrainerDetail(trainer.id)}
              activeOpacity={0.85}
            >
              <Text style={styles.secondaryButtonText}>Profil ansehen</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderTrainerDetail = () => {
    if (!isAuthenticated) {
      return renderAuthRequiredCard(
        "Trainerprofil geschuetzt",
        "Bitte erst registrieren oder anmelden."
      );
    }
    if (userRole !== ROLE_OWNER) {
      return renderAuthRequiredCard(
        "Bereich fuer Hundehalter",
        "Trainerdetails sind im Halter-Flow verfuegbar."
      );
    }

    if (!selectedTrainer) {
      return (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Kein Trainer ausgewaehlt</Text>
          <Text style={styles.cardBody}>Bitte waehle zuerst einen Trainer aus der Suche.</Text>
          <TouchableOpacity style={styles.primaryButton} onPress={() => setActiveTab("finden")} activeOpacity={0.85}>
            <Text style={styles.primaryButtonText}>Zur Suche</Text>
          </TouchableOpacity>
        </View>
      );
    }

    const initials = selectedTrainer.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    return (
      <View>
        <TouchableOpacity style={styles.backLink} onPress={() => setActiveTab("finden")} activeOpacity={0.85}>
          <Text style={styles.backLinkText}>← Zurueck zur Trainerliste</Text>
        </TouchableOpacity>

        <View style={styles.profileHero}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <View style={styles.profileHeroText}>
            <Text style={styles.profileName}>{selectedTrainer.name}</Text>
            <Text style={styles.profileMeta}>{selectedTrainer.location}</Text>
            <Text style={styles.profileMeta}>
              ★ {selectedTrainer.rating} | {selectedTrainer.reviews.length} Bewertungen
            </Text>
            <Text style={styles.profileMeta}>
              {selectedTrainer.verified ? "Verifiziertes Profil" : "Verifizierung ausstehend"}
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Kurz-Bio</Text>
          <Text style={styles.cardBody}>{selectedTrainer.bio}</Text>
          <Text style={styles.cardBody}>
            Erfahrung: {selectedTrainer.experienceYears} Jahre | Formate:{" "}
            {selectedTrainer.trainingFormats.join(", ")}
          </Text>
          <Text style={styles.cardBody}>Qualifikationen: {selectedTrainer.qualifications.join(", ")}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Kontakt und Standort</Text>
          <Text style={styles.cardBody}>Adresse: {selectedTrainer.address}</Text>
          <Text style={styles.cardBody}>Telefon: {selectedTrainer.phone}</Text>
          <Text style={styles.cardBody}>E-Mail: {selectedTrainer.email}</Text>
          <Text style={styles.cardBody}>Einzugsgebiet: {selectedTrainer.serviceAreaKm} km</Text>

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => openPhoneDialer(selectedTrainer.phone)}
              activeOpacity={0.85}
            >
              <Text style={styles.actionButtonText}>Anrufen</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => openEmailClient(selectedTrainer.email)}
              activeOpacity={0.85}
            >
              <Text style={styles.actionButtonText}>E-Mail</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => openExternalUrl(selectedTrainer.website)}
              activeOpacity={0.85}
            >
              <Text style={styles.actionButtonText}>Website</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Leistungsangebot und Preise</Text>
          {selectedTrainer.services.map((service) => (
            <View key={service.id} style={styles.serviceCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.serviceTitle}>{service.title}</Text>
                <Text style={styles.servicePrice}>{service.price} EUR</Text>
              </View>
              <Text style={styles.cardBody}>Dauer: {service.duration}</Text>
              <Text style={styles.cardBody}>{service.description}</Text>
            </View>
          ))}
          <Text style={styles.cardBody}>Weitere Inhalte: {selectedTrainer.contentOffers.join(", ")}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Spezialisierungen</Text>
          <Text style={styles.tags}>{selectedTrainer.specialties.join(" | ")}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Naechste verfuegbare Termine</Text>
          {selectedTrainer.slots
            .slice()
            .sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt))
            .map((slot) => {
              const slotClass = slotClassMap[slot.classKey];
              const bookedCount = getSlotBookingCount(selectedTrainer.id, slot.id);
              const remaining = Math.max(slot.capacity - bookedCount, 0);
              return (
                <View key={slot.id} style={styles.slotDetailCard}>
                  <Text style={styles.slotDetailTitle}>{formatDateTimeDE(slot.startsAt)}</Text>
                  <Text style={styles.cardBody}>
                    {slotClass?.label || "Training"} | {slot.mode} | {slot.price} EUR
                  </Text>
                  <Text style={styles.cardBody}>
                    Plaetze: {bookedCount}/{slot.capacity} (frei: {remaining})
                  </Text>
                  <TouchableOpacity
                    style={[styles.slotButton, remaining === 0 ? styles.buttonDisabled : null]}
                    onPress={() => bookSlot(selectedTrainer, slot)}
                    activeOpacity={0.85}
                    disabled={remaining === 0}
                  >
                    <Text style={styles.slotButtonText}>
                      {remaining === 0 ? "Ausgebucht" : "Jetzt buchen"}
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            })}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Bewertungen</Text>
          {selectedTrainer.reviews.length === 0 ? (
            <Text style={styles.cardBody}>Noch keine Bewertungen.</Text>
          ) : (
            selectedTrainer.reviews
              .slice()
              .reverse()
              .map((review) => (
                <View key={review.id} style={styles.reviewCard}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.reviewHeadline}>
                      {review.author} | {review.rating}/5
                    </Text>
                    <Text style={styles.reviewDate}>{review.date || "-"}</Text>
                  </View>
                  <Text style={styles.cardBody}>{review.comment}</Text>
                </View>
              ))
          )}
        </View>
      </View>
    );
  };

  const renderTrainerDashboard = () => {
    if (!isAuthenticated) {
      return renderAuthRequiredCard(
        "Dashboard geschuetzt",
        "Bitte zuerst als Trainer anmelden."
      );
    }

    if (userRole !== ROLE_TRAINER) {
      return renderAuthRequiredCard(
        "Bereich fuer Trainer",
        "Das Dashboard ist nur fuer Hundetrainer."
      );
    }

    const slotsForSelectedDate = linkedTrainer
      ? linkedTrainer.slots
          .filter((slot) => slot.startsAt.startsWith(selectedCalendarDateKey))
          .sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt))
      : [];
    const allTrainerSlots = linkedTrainer
      ? linkedTrainer.slots.slice().sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt))
      : [];

    return (
      <View>
        <Text style={styles.sectionTitle}>Trainer-Dashboard</Text>
        <Text style={styles.sectionHint}>Verwalte Anfragen, Termine und dein Trainerprofil.</Text>

        {!linkedTrainer ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Kein Trainerprofil verknuepft</Text>
            <Text style={styles.cardBody}>
              Waehle dein Profil aus, damit wir Buchungen und Termine zuordnen koennen.
            </Text>
            <View style={styles.rowWrap}>
              {trainers.map((trainer) => (
                <TouchableOpacity
                  key={trainer.id}
                  style={[
                    styles.selectionChip,
                    authTrainerProfileId === trainer.id ? styles.selectionChipActive : null
                  ]}
                  onPress={() => setAuthTrainerProfileId(trainer.id)}
                  activeOpacity={0.85}
                >
                  <Text
                    style={
                      authTrainerProfileId === trainer.id ? styles.selectionChipTextActive : styles.selectionChipText
                    }
                  >
                    {trainer.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity
              style={[styles.primaryButton, !authTrainerProfileId ? styles.buttonDisabled : null]}
              disabled={!authTrainerProfileId}
              onPress={() => saveTrainerLink(authTrainerProfileId)}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryButtonText}>Profil verknuepfen</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Aktives Profil: {linkedTrainer.name}</Text>
              <Text style={styles.cardBody}>
                Offene Anfragen: {trainerBookings.filter((b) => b.status === "Anfrage").length}
              </Text>
              <Text style={styles.cardBody}>
                Bestaetigte Termine: {trainerBookings.filter((b) => b.status === "Bestaetigt").length}
              </Text>
              <Text style={styles.cardBody}>
                Abgeschlossene Termine: {trainerBookings.filter((b) => b.status === "Erledigt").length}
              </Text>
            </View>

            <View style={styles.slotShowcaseCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.cardTitle}>Angebotene Slots</Text>
                <Text style={styles.slotCountBadge}>{allTrainerSlots.length}</Text>
              </View>
              <Text style={styles.cardBody}>
                Diese Termine sind fuer Hundehalter sichtbar und buchbar.
              </Text>

              <Text style={styles.fieldLabel}>Slots am {formatDateDE(`${selectedCalendarDateKey}T12:00:00`)}</Text>
              {slotsForSelectedDate.length === 0 ? (
                <Text style={styles.cardBody}>An diesem Tag sind noch keine Slots eingetragen.</Text>
              ) : (
                slotsForSelectedDate.map((slot) => {
                  const slotClass = slotClassMap[slot.classKey];
                  const slotBookings = getSlotBookings(linkedTrainer.id, slot.id);
                  const bookedCount = slotBookings.length;
                  return (
                    <View key={slot.id} style={styles.slotManagementCard}>
                      <View style={styles.slotManagementRow}>
                        <TouchableOpacity style={styles.slotMetaBlock} onPress={() => openSlotDetailEdit(slot)} activeOpacity={0.85}>
                          <Text style={styles.cardBody}>
                            {formatDateTimeDE(slot.startsAt)} | {slotClass?.label || "Training"}
                          </Text>
                          <Text style={styles.cardBody}>
                            {slot.mode} | {slot.price} EUR | {bookedCount}/{slot.capacity} belegt
                          </Text>
                          <Text style={styles.slotPreviewLink}>Kurs oeffnen und bearbeiten</Text>
                          {slotBookings.length === 0 ? (
                            <Text style={styles.cardBodyMuted}>Noch keine Buchungen.</Text>
                          ) : (
                            slotBookings.map((booking) => (
                              <Text key={booking.id} style={styles.cardBodyMuted}>
                                Teilnehmer: {booking.ownerName} | Hund: {booking.dogName} | Status: {booking.status}
                              </Text>
                            ))
                          )}
                        </TouchableOpacity>

                        <View style={styles.slotActionColumn}>
                          <TouchableOpacity onPress={() => startQuickEditSlot(slot)} activeOpacity={0.85}>
                            <Text style={styles.quickEditText}>Quick-Edit</Text>
                          </TouchableOpacity>
                          <TouchableOpacity onPress={() => removeTrainerSlot(slot.id)} activeOpacity={0.85}>
                            <Text style={styles.removeText}>Entfernen</Text>
                          </TouchableOpacity>
                        </View>
                      </View>

                      {quickEditSlotId === slot.id ? (
                        <View style={styles.inlineSlotEditCard}>
                          <Text style={styles.fieldLabel}>Quick-Edit Kapazitaet</Text>
                          <TextInput
                            style={styles.input}
                            value={quickEditDraft.capacity}
                            onChangeText={(value) =>
                              setQuickEditDraft((prev) => ({
                                ...prev,
                                capacity: slot.mode === "Einzel" ? "1" : value.replace(/[^0-9]/g, "")
                              }))
                            }
                            keyboardType="number-pad"
                            editable={slot.mode !== "Einzel"}
                            placeholder="Kapazitaet"
                            placeholderTextColor="#7a8f85"
                          />

                          <Text style={styles.fieldLabel}>Quick-Edit Preis (EUR)</Text>
                          <TextInput
                            style={styles.input}
                            value={quickEditDraft.price}
                            onChangeText={(value) =>
                              setQuickEditDraft((prev) => ({
                                ...prev,
                                price: value.replace(/[^0-9.,]/g, "")
                              }))
                            }
                            keyboardType="decimal-pad"
                            placeholder="Preis"
                            placeholderTextColor="#7a8f85"
                          />

                          <View style={styles.buttonRow}>
                            <TouchableOpacity
                              style={styles.primaryButtonWide}
                              onPress={() => saveQuickEditSlot(slot)}
                              activeOpacity={0.85}
                            >
                              <Text style={styles.primaryButtonText}>Speichern</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.secondaryButtonWide} onPress={cancelQuickEditSlot} activeOpacity={0.85}>
                              <Text style={styles.secondaryButtonText}>Abbrechen</Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      ) : null}
                    </View>
                  );
                })
              )}

              <Text style={styles.fieldLabel}>Naechste Termine</Text>
              {allTrainerSlots.length === 0 ? (
                <Text style={styles.cardBody}>Noch keine Slots angelegt.</Text>
              ) : (
                allTrainerSlots.slice(0, 6).map((slot) => {
                  const slotClass = slotClassMap[slot.classKey];
                  const bookedCount = getSlotBookingCount(linkedTrainer.id, slot.id);
                  return (
                    <TouchableOpacity
                      key={`next_${slot.id}`}
                      style={styles.slotPreviewRow}
                      onPress={() => jumpToCalendarDate(slot.startsAt.slice(0, 10))}
                      activeOpacity={0.85}
                    >
                      <Text style={styles.slotPreviewText}>
                        {formatDateTimeDE(slot.startsAt)} | {slotClass?.label || "Training"} | {slot.price} EUR
                      </Text>
                      <Text style={styles.slotPreviewLink}>Gebucht: {bookedCount} | Zum Tag</Text>
                    </TouchableOpacity>
                  );
                })
              )}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Kalender und Slot-Management</Text>
              <Text style={styles.cardBody}>
                Waehle Monat und Tag (bis 3 Jahre im Voraus), dann Kategorie und Uhrzeit per Klick.
              </Text>

              <Text style={styles.fieldLabel}>Monat</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.monthSelector}
                contentContainerStyle={styles.monthSelectorContent}
              >
                {calendarMonthOptions.map((option) => (
                  <TouchableOpacity
                    key={String(option.offset)}
                    style={[
                      styles.selectionChip,
                      styles.monthSelectorChip,
                      calendarMonthOffset === option.offset ? styles.selectionChipActive : null
                    ]}
                    onPress={() => setCalendarMonthOffset(option.offset)}
                    activeOpacity={0.85}
                  >
                    <Text
                      style={calendarMonthOffset === option.offset ? styles.selectionChipTextActive : styles.selectionChipText}
                    >
                      {option.monthLabel}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <View style={styles.calendarGrid}>
                {calendarDateOptions.map((option) => (
                  <TouchableOpacity
                    key={option.dateKey}
                    style={[
                      styles.calendarDayChip,
                      selectedCalendarDateKey === option.dateKey ? styles.calendarDayChipActive : null
                    ]}
                    onPress={() => setSelectedCalendarDateKey(option.dateKey)}
                    activeOpacity={0.85}
                  >
                    <Text
                      style={
                        selectedCalendarDateKey === option.dateKey
                          ? styles.calendarDayChipTextActive
                          : styles.calendarDayChipText
                      }
                    >
                      {option.dayLabel}
                    </Text>
                    <Text
                      style={
                        selectedCalendarDateKey === option.dateKey
                          ? styles.calendarDayChipTextActive
                          : styles.calendarDayChipText
                      }
                    >
                      {option.dateLabel}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.fieldLabel}>Uhrzeit</Text>
              <TouchableOpacity style={styles.timePickerTrigger} onPress={openTimeWheel} activeOpacity={0.85}>
                <Text style={styles.timePickerTriggerText}>{quickSlotDraft.time} Uhr</Text>
                <Text style={styles.timePickerTriggerHint}>Drehrad oeffnen</Text>
              </TouchableOpacity>

              <Text style={styles.fieldLabel}>Preis fuer dieses Angebot (EUR)</Text>
              <TextInput
                style={styles.input}
                value={quickSlotDraft.price}
                onChangeText={(value) =>
                  setQuickSlotDraft((prev) => ({
                    ...prev,
                    price: value.replace(/[^0-9.,]/g, "")
                  }))
                }
                keyboardType="decimal-pad"
                placeholder="z. B. 79"
                placeholderTextColor="#7a8f85"
              />

              <View style={styles.rowBetween}>
                <Text style={styles.fieldLabelInline}>Slot-Kategorie</Text>
                <TouchableOpacity style={styles.addCategoryButton} onPress={startAddCategory} activeOpacity={0.85}>
                  <Text style={styles.addCategoryButtonText}>+ Kategorie</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.rowWrap}>
                {slotClasses.map((slotClass) => (
                  <TouchableOpacity
                    key={slotClass.key}
                    style={[
                      styles.selectionChip,
                      quickSlotDraft.classKey === slotClass.key ? styles.selectionChipActive : null
                    ]}
                    onPress={() =>
                      setQuickSlotDraft((prev) => ({
                        ...prev,
                        classKey: slotClass.key,
                        capacity: String(slotClass.mode === "Einzel" ? 1 : slotClass.defaultCapacity),
                        price: suggestPriceByClassKey(slotClass.key)
                      }))
                    }
                    activeOpacity={0.85}
                  >
                    <Text
                      style={
                        quickSlotDraft.classKey === slotClass.key
                          ? styles.selectionChipTextActive
                          : styles.selectionChipText
                      }
                    >
                      {slotClass.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {isAddCategoryOpen ? (
                <View style={styles.inlineCreateCard}>
                  <Text style={styles.fieldLabel}>Neue Kategorie (Name)</Text>
                  <TextInput
                    style={styles.input}
                    value={newCategoryDraft.label}
                    onChangeText={(value) => setNewCategoryDraft((prev) => ({ ...prev, label: value }))}
                    placeholder="z. B. Rueckruf Intensiv"
                    placeholderTextColor="#7a8f85"
                  />

                  <Text style={styles.fieldLabel}>Modus</Text>
                  <View style={styles.rowWrap}>
                    {["Einzel", "Gruppe"].map((mode) => (
                      <TouchableOpacity
                        key={mode}
                        style={[
                          styles.selectionChip,
                          newCategoryDraft.mode === mode ? styles.selectionChipActive : null
                        ]}
                        onPress={() =>
                          setNewCategoryDraft((prev) => ({
                            ...prev,
                            mode,
                            defaultCapacity: mode === "Einzel" ? "1" : prev.defaultCapacity || "6"
                          }))
                        }
                        activeOpacity={0.85}
                      >
                        <Text
                          style={newCategoryDraft.mode === mode ? styles.selectionChipTextActive : styles.selectionChipText}
                        >
                          {mode}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  <Text style={styles.fieldLabel}>Standard-Kapazitaet</Text>
                  <TextInput
                    style={styles.input}
                    value={String(newCategoryDraft.defaultCapacity)}
                    onChangeText={(value) =>
                      setNewCategoryDraft((prev) => ({
                        ...prev,
                        defaultCapacity:
                          prev.mode === "Einzel" ? "1" : value.replace(/[^0-9]/g, "")
                      }))
                    }
                    keyboardType="number-pad"
                    editable={newCategoryDraft.mode !== "Einzel"}
                    placeholder="z. B. 5"
                    placeholderTextColor="#7a8f85"
                  />

                  <View style={styles.buttonRow}>
                    <TouchableOpacity style={styles.primaryButtonWide} onPress={saveNewCategory} activeOpacity={0.85}>
                      <Text style={styles.primaryButtonText}>Kategorie speichern</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.secondaryButtonWide} onPress={cancelAddCategory} activeOpacity={0.85}>
                      <Text style={styles.secondaryButtonText}>Abbrechen</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ) : null}

              <Text style={styles.fieldLabel}>Kapazitaet</Text>
              <TextInput
                style={styles.input}
                value={String(quickSlotDraft.capacity)}
                onChangeText={(value) =>
                  setQuickSlotDraft((prev) => ({
                    ...prev,
                    capacity:
                      slotClassMap[prev.classKey]?.mode === "Einzel" ? "1" : value.replace(/[^0-9]/g, "")
                  }))
                }
                keyboardType="number-pad"
                editable={slotClassMap[quickSlotDraft.classKey]?.mode !== "Einzel"}
                placeholder="z. B. 3 oder 5"
                placeholderTextColor="#7a8f85"
              />
              <Text style={styles.cardBodyMuted}>
                Kapazitaet frei waehlbar. Bei Einzelstunden wird automatisch 1 gesetzt.
              </Text>

              <TouchableOpacity style={styles.primaryButton} onPress={addTrainerSlot} activeOpacity={0.85}>
                <Text style={styles.primaryButtonText}>Slot im Kalender erstellen</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Buchungsanfragen und Termine</Text>
              {trainerBookings.length === 0 ? (
                <Text style={styles.cardBody}>Noch keine Buchungen fuer dein Profil.</Text>
              ) : (
                trainerBookings.map((booking) => (
                  <View key={booking.id} style={styles.dashboardBookingCard}>
                    <View style={styles.rowBetween}>
                      <Text style={styles.cardTitle}>{booking.ownerName}</Text>
                      <Text style={styles.dashboardStatus}>{booking.status || "Anfrage"}</Text>
                    </View>
                    <Text style={styles.cardBody}>
                      {formatDateTimeDE(booking.slotStartsAt)} | {booking.slotLabel} | {booking.slotMode}
                    </Text>
                    <Text style={styles.cardBody}>
                      Hund: {booking.dogName} | Ziel: {booking.goal}
                    </Text>
                    <Text style={styles.cardBody}>Kontakt: {booking.ownerEmail || "nicht hinterlegt"}</Text>

                    {booking.status === "Anfrage" ? (
                      <View style={styles.rowWrap}>
                        <TouchableOpacity
                          style={styles.actionButton}
                          onPress={() => updateBookingStatus(booking.id, "Bestaetigt")}
                          activeOpacity={0.85}
                        >
                          <Text style={styles.actionButtonText}>Bestaetigen</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.actionButton}
                          onPress={() => updateBookingStatus(booking.id, "Abgelehnt")}
                          activeOpacity={0.85}
                        >
                          <Text style={styles.actionButtonText}>Ablehnen</Text>
                        </TouchableOpacity>
                      </View>
                    ) : null}

                    {booking.status === "Bestaetigt" ? (
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => updateBookingStatus(booking.id, "Erledigt")}
                        activeOpacity={0.85}
                      >
                        <Text style={styles.actionButtonText}>Als erledigt markieren</Text>
                      </TouchableOpacity>
                    ) : null}
                    <Text style={styles.cardBodyMuted}>
                      Bei Statusaenderung wird der Hundehalter per In-App und E-Mail (simuliert) informiert.
                    </Text>
                  </View>
                ))
              )}
            </View>
          </View>
        )}

        <Modal
          visible={isTimePickerOpen}
          transparent
          animationType="fade"
          onRequestClose={closeTimeWheel}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalCard}>
              <Text style={styles.cardTitle}>Uhrzeit waehlen</Text>
              <Text style={styles.cardBody}>Drehe Stunde und Minute individuell.</Text>

              <View style={styles.timeWheelRow}>
                <View style={styles.timeWheelColumn}>
                  <Text style={styles.timeWheelLabel}>Stunde</Text>
                  <ScrollView
                    ref={hourWheelRef}
                    style={styles.timeWheelList}
                    contentContainerStyle={styles.timeWheelContent}
                    showsVerticalScrollIndicator={false}
                    snapToInterval={TIME_WHEEL_ITEM_HEIGHT}
                    decelerationRate="fast"
                    onMomentumScrollEnd={onHourWheelScrollEnd}
                  >
                    {hourOptions.map((hour) => (
                      <TouchableOpacity
                        key={`hour_${hour}`}
                        style={[styles.timeWheelItem, timeWheelHour === hour ? styles.timeWheelItemActive : null]}
                        onPress={() => {
                          setTimeWheelHour(hour);
                          hourWheelRef.current?.scrollTo?.({
                            y: hour * TIME_WHEEL_ITEM_HEIGHT,
                            animated: true
                          });
                        }}
                        activeOpacity={0.85}
                      >
                        <Text style={timeWheelHour === hour ? styles.timeWheelTextActive : styles.timeWheelText}>
                          {toTwoDigits(hour)}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>

                <View style={styles.timeWheelColumn}>
                  <Text style={styles.timeWheelLabel}>Minute</Text>
                  <ScrollView
                    ref={minuteWheelRef}
                    style={styles.timeWheelList}
                    contentContainerStyle={styles.timeWheelContent}
                    showsVerticalScrollIndicator={false}
                    snapToInterval={TIME_WHEEL_ITEM_HEIGHT}
                    decelerationRate="fast"
                    onMomentumScrollEnd={onMinuteWheelScrollEnd}
                  >
                    {minuteOptions.map((minute) => (
                      <TouchableOpacity
                        key={`minute_${minute}`}
                        style={[styles.timeWheelItem, timeWheelMinute === minute ? styles.timeWheelItemActive : null]}
                        onPress={() => {
                          setTimeWheelMinute(minute);
                          minuteWheelRef.current?.scrollTo?.({
                            y: minute * TIME_WHEEL_ITEM_HEIGHT,
                            animated: true
                          });
                        }}
                        activeOpacity={0.85}
                      >
                        <Text style={timeWheelMinute === minute ? styles.timeWheelTextActive : styles.timeWheelText}>
                          {toTwoDigits(minute)}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              </View>

              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.primaryButtonWide} onPress={saveTimeWheel} activeOpacity={0.85}>
                  <Text style={styles.primaryButtonText}>Uhrzeit uebernehmen</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.secondaryButtonWide} onPress={closeTimeWheel} activeOpacity={0.85}>
                  <Text style={styles.secondaryButtonText}>Abbrechen</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        <Modal
          visible={isSlotDetailEditOpen}
          transparent
          animationType="fade"
          onRequestClose={closeSlotDetailEdit}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalCard}>
              <Text style={styles.cardTitle}>Kurs bearbeiten</Text>
              <Text style={styles.cardBody}>Detail-Edit fuer Datum, Uhrzeit, Kategorie, Kapazitaet und Preis.</Text>

              <Text style={styles.fieldLabel}>Datum (YYYY-MM-DD)</Text>
              <TextInput
                style={styles.input}
                value={slotDetailDraft.dateKey}
                onChangeText={(value) =>
                  setSlotDetailDraft((prev) => ({
                    ...prev,
                    dateKey: value.replace(/[^0-9-]/g, "").slice(0, 10)
                  }))
                }
                placeholder="2026-03-15"
                placeholderTextColor="#7a8f85"
              />

              <Text style={styles.fieldLabel}>Uhrzeit (HH:MM)</Text>
              <TextInput
                style={styles.input}
                value={slotDetailDraft.time}
                onChangeText={(value) =>
                  setSlotDetailDraft((prev) => ({
                    ...prev,
                    time: value.replace(/[^0-9:]/g, "").slice(0, 5)
                  }))
                }
                placeholder="14:30"
                placeholderTextColor="#7a8f85"
              />

              <Text style={styles.fieldLabel}>Kategorie</Text>
              <View style={styles.rowWrap}>
                {slotClasses.map((slotClass) => (
                  <TouchableOpacity
                    key={`detail_${slotClass.key}`}
                    style={[
                      styles.selectionChip,
                      slotDetailDraft.classKey === slotClass.key ? styles.selectionChipActive : null
                    ]}
                    onPress={() =>
                      setSlotDetailDraft((prev) => ({
                        ...prev,
                        classKey: slotClass.key,
                        capacity: slotClass.mode === "Einzel" ? "1" : prev.capacity || String(slotClass.defaultCapacity),
                        price: prev.price || suggestPriceByClassKey(slotClass.key)
                      }))
                    }
                    activeOpacity={0.85}
                  >
                    <Text
                      style={
                        slotDetailDraft.classKey === slotClass.key
                          ? styles.selectionChipTextActive
                          : styles.selectionChipText
                      }
                    >
                      {slotClass.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.fieldLabel}>Kapazitaet</Text>
              <TextInput
                style={styles.input}
                value={slotDetailDraft.capacity}
                onChangeText={(value) =>
                  setSlotDetailDraft((prev) => ({
                    ...prev,
                    capacity:
                      slotClassMap[prev.classKey]?.mode === "Einzel" ? "1" : value.replace(/[^0-9]/g, "")
                  }))
                }
                keyboardType="number-pad"
                editable={slotClassMap[slotDetailDraft.classKey]?.mode !== "Einzel"}
                placeholder="z. B. 5"
                placeholderTextColor="#7a8f85"
              />

              <Text style={styles.fieldLabel}>Preis (EUR)</Text>
              <TextInput
                style={styles.input}
                value={slotDetailDraft.price}
                onChangeText={(value) =>
                  setSlotDetailDraft((prev) => ({
                    ...prev,
                    price: value.replace(/[^0-9.,]/g, "")
                  }))
                }
                keyboardType="decimal-pad"
                placeholder="z. B. 89"
                placeholderTextColor="#7a8f85"
              />

              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.primaryButtonWide} onPress={saveSlotDetailEdit} activeOpacity={0.85}>
                  <Text style={styles.primaryButtonText}>Speichern</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.secondaryButtonWide} onPress={closeSlotDetailEdit} activeOpacity={0.85}>
                  <Text style={styles.secondaryButtonText}>Abbrechen</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    );
  };

  const renderUserProfile = () => {
    if (!isAuthenticated) {
      return renderAuthRequiredCard(
        "Profilbereich geschuetzt",
        "Bitte registrieren, um dein Profil anzulegen."
      );
    }

    if (userRole === ROLE_TRAINER) {
      if (!linkedTrainer) {
        return (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Kein Trainerprofil verbunden</Text>
            <Text style={styles.cardBody}>
              Bitte verknuepfe im Dashboard dein Profil. Danach kannst du es hier bearbeiten.
            </Text>
            <TouchableOpacity style={styles.primaryButton} onPress={() => setActiveTab("dashboard")} activeOpacity={0.85}>
              <Text style={styles.primaryButtonText}>Zum Dashboard</Text>
            </TouchableOpacity>
          </View>
        );
      }

      if (!isTrainerProfileEditing || !trainerProfileDraft) {
        return (
          <View>
            <Text style={styles.sectionTitle}>Trainerprofil bearbeiten</Text>
            <Text style={styles.sectionHint}>Diese Daten sehen Hundehalter auf deiner Detailseite.</Text>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>{linkedTrainer.name}</Text>
              <Text style={styles.cardBody}>{linkedTrainer.address}</Text>
              <Text style={styles.cardBody}>
                {linkedTrainer.phone} | {linkedTrainer.email}
              </Text>
              <Text style={styles.cardBody}>
                Preise werden pro Angebot im Dashboard gepflegt (Kalender und Slot-Management).
              </Text>
              <Text style={styles.cardBody}>Spezialisierungen: {linkedTrainer.specialties.join(", ")}</Text>
              <Text style={styles.cardBody}>Formate: {linkedTrainer.trainingFormats.join(", ")}</Text>
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.primaryButtonWide} onPress={startTrainerProfileEdit} activeOpacity={0.85}>
                <Text style={styles.primaryButtonText}>Profil bearbeiten</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      }

      return (
        <View>
          <Text style={styles.sectionTitle}>Trainerprofil bearbeiten</Text>
          <Text style={styles.sectionHint}>Felder aktualisieren und anschliessend speichern.</Text>

          <Text style={styles.fieldLabel}>Name</Text>
          <TextInput style={styles.input} value={trainerProfileDraft.name} onChangeText={(value) => updateTrainerDraft("name", value)} />

          <Text style={styles.fieldLabel}>Adresse</Text>
          <TextInput
            style={styles.input}
            value={trainerProfileDraft.address}
            onChangeText={(value) => updateTrainerDraft("address", value)}
          />

          <Text style={styles.fieldLabel}>Telefon</Text>
          <TextInput
            style={styles.input}
            value={trainerProfileDraft.phone}
            onChangeText={(value) => updateTrainerDraft("phone", value)}
          />

          <Text style={styles.fieldLabel}>E-Mail</Text>
          <TextInput
            style={styles.input}
            value={trainerProfileDraft.email}
            onChangeText={(value) => updateTrainerDraft("email", value)}
            autoCapitalize="none"
          />

          <Text style={styles.fieldLabel}>Website</Text>
          <TextInput
            style={styles.input}
            value={trainerProfileDraft.website}
            onChangeText={(value) => updateTrainerDraft("website", value)}
            autoCapitalize="none"
          />

          <Text style={styles.fieldLabel}>Kurz-Bio</Text>
          <TextInput
            style={[styles.input, styles.inputLarge]}
            value={trainerProfileDraft.bio}
            onChangeText={(value) => updateTrainerDraft("bio", value)}
            multiline
          />

          <Text style={styles.fieldLabel}>Spezialisierungen (kommagetrennt)</Text>
          <TextInput
            style={styles.input}
            value={trainerProfileDraft.specialties}
            onChangeText={(value) => updateTrainerDraft("specialties", value)}
          />

          <Text style={styles.fieldLabel}>Trainingsformate (kommagetrennt)</Text>
          <TextInput
            style={styles.input}
            value={trainerProfileDraft.trainingFormats}
            onChangeText={(value) => updateTrainerDraft("trainingFormats", value)}
          />

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.primaryButtonWide} onPress={saveTrainerProfileEdit} activeOpacity={0.85}>
              <Text style={styles.primaryButtonText}>Speichern</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButtonWide} onPress={cancelTrainerProfileEdit} activeOpacity={0.85}>
              <Text style={styles.secondaryButtonText}>Abbrechen</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    return (
      <View>
        <Text style={styles.sectionTitle}>Hundehalter Profil</Text>
        <Text style={styles.sectionHint}>Diese Daten nutzt das Matchmaking fuer passende Trainer.</Text>

        <TextInput
          style={styles.input}
          value={ownerProfile.ownerName}
          onChangeText={(value) => updateProfile("ownerName", value)}
          placeholder="Dein Name"
          placeholderTextColor="#777"
        />
        <TextInput
          style={styles.input}
          value={ownerProfile.city}
          onChangeText={(value) => updateProfile("city", value)}
          placeholder="Dein Standort"
          placeholderTextColor="#777"
        />
        <TextInput
          style={styles.input}
          value={ownerProfile.dogName}
          onChangeText={(value) => updateProfile("dogName", value)}
          placeholder="Hundename"
          placeholderTextColor="#777"
        />
        <TextInput
          style={styles.input}
          value={ownerProfile.dogBreed}
          onChangeText={(value) => updateProfile("dogBreed", value)}
          placeholder="Rasse"
          placeholderTextColor="#777"
        />
        <TextInput
          style={styles.input}
          value={ownerProfile.dogAge}
          onChangeText={(value) => updateProfile("dogAge", value)}
          placeholder="Alter in Jahren"
          placeholderTextColor="#777"
          keyboardType="numeric"
        />
        <TextInput
          style={[styles.input, styles.inputLarge]}
          value={ownerProfile.goal}
          onChangeText={(value) => updateProfile("goal", value)}
          placeholder="Trainingsziel (z. B. Hundebegegnungen entspannt meistern)"
          placeholderTextColor="#777"
          multiline
        />
      </View>
    );
  };

  const renderBookings = () => {
    if (!isAuthenticated) {
      return renderAuthRequiredCard(
        "Buchungen geschuetzt",
        "Bitte zuerst registrieren oder anmelden."
      );
    }
    if (userRole !== ROLE_OWNER) {
      return renderAuthRequiredCard(
        "Bereich fuer Hundehalter",
        "Diese Buchungsansicht ist fuer Hundehalter."
      );
    }

    return (
      <View>
        <Text style={styles.sectionTitle}>Buchungen und Zahlung</Text>
        <Text style={styles.sectionHint}>
          MVP: Zahlungsauswahl als Vorbereitung fuer echte Stripe/PayPal Integration.
        </Text>

        {currentOwnerNotifications.length > 0 ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Mitteilungen</Text>
            {currentOwnerNotifications.slice(0, 5).map((notification) => (
              <View key={notification.id} style={styles.notificationItem}>
                <Text style={styles.notificationTitle}>{notification.title}</Text>
                <Text style={styles.cardBody}>{notification.message}</Text>
                <Text style={styles.cardBodyMuted}>
                  Kanal: {notification.channels.join(" + ")} | {formatDateTimeDE(notification.createdAt)}
                </Text>
              </View>
            ))}
          </View>
        ) : null}

        <View style={styles.rowWrap}>
          {["stripe", "paypal"].map((method) => (
            <TouchableOpacity
              key={method}
              style={[styles.chip, paymentMethod === method ? styles.chipActive : null]}
              onPress={() => setPaymentMethod(method)}
              activeOpacity={0.85}
            >
              <Text style={paymentMethod === method ? styles.chipTextActive : styles.chipText}>
                {method.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {ownerBookings.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Noch keine eigenen Buchungen</Text>
            <Text style={styles.cardBody}>Buche einen passenden Slot in der Trainersuche.</Text>
          </View>
        ) : null}

        {ownerBookings.map((booking) => (
          <View key={booking.id} style={styles.card}>
            <Text style={styles.cardTitle}>{booking.trainerName}</Text>
            <Text style={styles.cardBody}>
              {formatDateTimeDE(booking.slotStartsAt)} | {booking.price} EUR | {booking.paymentMethod.toUpperCase()}
            </Text>
            <Text style={styles.cardBody}>
              {booking.slotLabel} | {booking.slotMode} | Hund: {booking.dogName}
            </Text>
            <Text style={styles.cardBody}>Trainingsziel: {booking.goal}</Text>
            <Text style={styles.cardBody}>Status: {booking.status || "Anfrage"}</Text>
            {booking.rated ? (
              <Text style={styles.ratingDone}>Bewertet</Text>
            ) : booking.status !== "Erledigt" ? (
              <Text style={styles.cardBody}>Bewertung nach Abschluss moeglich.</Text>
            ) : (
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => setReviewBookingId(booking.id)}
                activeOpacity={0.85}
              >
                <Text style={styles.secondaryButtonText}>Jetzt bewerten</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}

        {reviewBookingId ? (
          <View style={styles.detailPanel}>
            <Text style={styles.detailTitle}>Bewertung erfassen</Text>
            <TextInput
              style={styles.input}
              value={reviewRating}
              onChangeText={setReviewRating}
              keyboardType="numeric"
              placeholder="Sterne 1-5"
              placeholderTextColor="#777"
            />
            <TextInput
              style={[styles.input, styles.inputLarge]}
              value={reviewComment}
              onChangeText={setReviewComment}
              multiline
              placeholder="Kommentar"
              placeholderTextColor="#777"
            />
            <TouchableOpacity style={styles.primaryButton} onPress={submitReview} activeOpacity={0.85}>
              <Text style={styles.primaryButtonText}>Bewertung speichern</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </View>
    );
  };

  const userLabel =
    currentUser?.user_metadata?.full_name || currentUser?.user_metadata?.name || currentUser?.email || "Unbekannt";

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerBrandRow}>
            <View style={styles.brandMark}>
              <Text style={styles.brandMarkText}>HT</Text>
            </View>
            <View style={styles.brandMeta}>
              <View style={styles.brandTitleRow}>
                <Text style={styles.headerTitle}>HundeTrainer</Text>
                <Text style={styles.proBadge}>PRO</Text>
              </View>
              <Text style={styles.headerSubtitle}>Dawn Paws Interface</Text>
            </View>
            {isAuthenticated ? (
              <View style={styles.onlineBadge}>
                <Text style={styles.onlineBadgeText}>Online</Text>
              </View>
            ) : null}
          </View>
          {isAuthenticated ? (
            <View style={styles.rowBetween}>
              <Text style={styles.userInfo}>
                Angemeldet als: {userLabel} ({roleLabel(userRole)})
              </Text>
              <TouchableOpacity onPress={logout} activeOpacity={0.85}>
                <Text style={styles.logoutText}>Abmelden</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <Text style={styles.userInfo}>{authLoading ? "Pruefe Session..." : "Nicht eingeloggt"}</Text>
          )}
        </View>

        <ScrollView contentContainerStyle={styles.contentContainer}>
          {activeTab === "start" ? renderPublicStart() : null}
          {activeTab === "auth" ? renderAuth() : null}
          {activeTab === "finden" ? renderTrainerFinder() : null}
          {activeTab === "trainerDetail" ? renderTrainerDetail() : null}
          {activeTab === "dashboard" ? renderTrainerDashboard() : null}
          {activeTab === "profil" ? renderUserProfile() : null}
          {activeTab === "termine" ? renderBookings() : null}
        </ScrollView>

        <View style={styles.tabBar}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tabButton, activeTab === tab.key ? styles.tabButtonActive : null]}
              onPress={() => setActiveTab(tab.key)}
              activeOpacity={0.9}
            >
              <Text style={activeTab === tab.key ? styles.tabTextActive : styles.tabText}>{tab.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: DAWN_THEME.bg
  },
  container: {
    flex: 1
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: DAWN_THEME.card,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    borderBottomWidth: 1,
    borderBottomColor: DAWN_THEME.border
  },
  headerBrandRow: {
    flexDirection: "row",
    alignItems: "center"
  },
  brandMark: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: DAWN_THEME.primary,
    alignItems: "center",
    justifyContent: "center"
  },
  brandMarkText: {
    color: "#FBF7EF",
    fontSize: 13,
    fontWeight: "800"
  },
  brandMeta: {
    marginLeft: 10,
    flex: 1
  },
  brandTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  proBadge: {
    backgroundColor: DAWN_THEME.sunrise,
    color: "#FBF7EF",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 999,
    fontSize: 10,
    fontWeight: "800",
    overflow: "hidden"
  },
  onlineBadge: {
    borderWidth: 1,
    borderColor: "#BFD0C2",
    backgroundColor: DAWN_THEME.primarySoft,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  onlineBadgeText: {
    color: DAWN_THEME.primary,
    fontSize: 11,
    fontWeight: "700"
  },
  headerTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: DAWN_THEME.text
  },
  headerSubtitle: {
    marginTop: 2,
    color: DAWN_THEME.textMuted,
    fontSize: 11
  },
  userInfo: {
    marginTop: 8,
    color: DAWN_THEME.textMuted,
    fontSize: 12
  },
  logoutText: {
    marginTop: 8,
    color: DAWN_THEME.primary,
    fontWeight: "700",
    fontSize: 12
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 100
  },
  trainerHeroBanner: {
    borderRadius: 22,
    overflow: "hidden",
    marginBottom: 12,
    minHeight: 168
  },
  trainerHeroBannerImage: {
    borderRadius: 22
  },
  trainerHeroOverlay: {
    minHeight: 168,
    backgroundColor: "rgba(34, 70, 52, 0.48)",
    paddingHorizontal: 16,
    paddingVertical: 16,
    justifyContent: "flex-end"
  },
  trainerHeroTitle: {
    color: "#FBF7EF",
    fontSize: 24,
    fontWeight: "800",
    lineHeight: 29
  },
  trainerHeroText: {
    marginTop: 6,
    color: "#F0F5EE",
    fontSize: 13,
    fontWeight: "600"
  },
  heroPillLabel: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: "rgba(245, 177, 72, 0.92)",
    color: "#FBF7EF",
    fontSize: 10,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.3,
    marginBottom: 8
  },
  publicHeroBanner: {
    borderRadius: 22,
    overflow: "hidden",
    marginBottom: 10,
    minHeight: 176
  },
  publicHeroBannerImage: {
    borderRadius: 22
  },
  publicHeroOverlay: {
    minHeight: 176,
    justifyContent: "flex-end",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "rgba(33, 62, 47, 0.42)"
  },
  heroBannerText: {
    marginTop: 8,
    color: "#EEF4EC",
    fontSize: 13
  },
  heroCard: {
    backgroundColor: DAWN_THEME.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: DAWN_THEME.border,
    padding: 14,
    marginBottom: 12
  },
  quickAccessRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 10
  },
  quickAccessButton: {
    borderWidth: 1,
    borderColor: DAWN_THEME.border,
    backgroundColor: DAWN_THEME.cardSoft,
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 14
  },
  quickAccessButtonText: {
    color: DAWN_THEME.primary,
    fontSize: 13,
    fontWeight: "800"
  },
  feedCard: {
    backgroundColor: DAWN_THEME.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: DAWN_THEME.border,
    padding: 14,
    marginBottom: 12
  },
  feedBadgePill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999
  },
  feedBadgePrimary: {
    backgroundColor: DAWN_THEME.primary
  },
  feedBadgeSunrise: {
    backgroundColor: DAWN_THEME.sunrise
  },
  feedBadgeEarth: {
    backgroundColor: "#8F6D46"
  },
  feedBadgeText: {
    color: "#FBF7EF",
    fontWeight: "800",
    fontSize: 11
  },
  feedDate: {
    color: DAWN_THEME.textMuted,
    fontSize: 12
  },
  feedTitle: {
    marginTop: 6,
    color: DAWN_THEME.text,
    fontSize: 16,
    fontWeight: "700"
  },
  feedCtaButton: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: DAWN_THEME.border,
    paddingTop: 10
  },
  feedCtaButtonText: {
    color: DAWN_THEME.primary,
    fontSize: 13,
    fontWeight: "800"
  },
  warningCard: {
    backgroundColor: "#F9F1E2",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E7D3AA",
    padding: 12,
    marginBottom: 12
  },
  statusCard: {
    backgroundColor: DAWN_THEME.cardSoft,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: DAWN_THEME.border,
    padding: 12,
    marginBottom: 12
  },
  roleSelector: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10
  },
  roleChip: {
    flex: 1,
    borderWidth: 1,
    borderColor: DAWN_THEME.border,
    borderRadius: 999,
    paddingVertical: 8,
    alignItems: "center",
    backgroundColor: DAWN_THEME.card
  },
  roleChipActive: {
    backgroundColor: DAWN_THEME.primary,
    borderColor: DAWN_THEME.primary
  },
  roleChipText: {
    color: DAWN_THEME.primary,
    fontSize: 12,
    fontWeight: "700"
  },
  roleChipTextActive: {
    color: "#FBF7EF",
    fontSize: 12,
    fontWeight: "700"
  },
  selectionChip: {
    borderWidth: 1,
    borderColor: DAWN_THEME.border,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: DAWN_THEME.card
  },
  selectionChipActive: {
    backgroundColor: DAWN_THEME.primary,
    borderColor: DAWN_THEME.primary
  },
  selectionChipDisabled: {
    opacity: 0.4
  },
  selectionChipText: {
    color: DAWN_THEME.primary,
    fontSize: 12,
    fontWeight: "600"
  },
  selectionChipTextActive: {
    color: "#FBF7EF",
    fontSize: 12,
    fontWeight: "700"
  },
  selectionChipTextDisabled: {
    color: "#8A958A"
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#8B6424"
  },
  heroTitle: {
    fontSize: 25,
    fontWeight: "800",
    color: "#FBF7EF",
    lineHeight: 31
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: DAWN_THEME.text,
    marginBottom: 8
  },
  sectionHint: {
    fontSize: 13,
    color: DAWN_THEME.textMuted,
    marginBottom: 12
  },
  fieldLabel: {
    marginTop: 10,
    marginBottom: 6,
    color: "#3A5F4D",
    fontSize: 12,
    fontWeight: "700"
  },
  fieldLabelInline: {
    marginTop: 10,
    marginBottom: 6,
    color: "#3A5F4D",
    fontSize: 12,
    fontWeight: "700"
  },
  buttonRow: {
    marginTop: 6,
    flexDirection: "row",
    gap: 8
  },
  input: {
    backgroundColor: DAWN_THEME.card,
    borderWidth: 1,
    borderColor: DAWN_THEME.border,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    color: DAWN_THEME.text
  },
  inputLarge: {
    minHeight: 72,
    textAlignVertical: "top"
  },
  card: {
    backgroundColor: DAWN_THEME.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: DAWN_THEME.border,
    padding: 12,
    marginBottom: 12
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: DAWN_THEME.text
  },
  cardBody: {
    marginTop: 6,
    color: DAWN_THEME.textMuted,
    fontSize: 13
  },
  cardBodyMuted: {
    marginTop: 4,
    color: "#7A8A80",
    fontSize: 12
  },
  notificationItem: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#E3DACB"
  },
  notificationTitle: {
    color: "#25362C",
    fontSize: 13,
    fontWeight: "700"
  },
  backLink: {
    marginBottom: 10
  },
  backLinkText: {
    color: "#2F6A4E",
    fontWeight: "700",
    fontSize: 13
  },
  profileHero: {
    backgroundColor: "#FBF7EF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D9CCB8",
    padding: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center"
  },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#2F6A4E",
    alignItems: "center",
    justifyContent: "center"
  },
  avatarText: {
    color: "#FBF7EF",
    fontWeight: "800",
    fontSize: 20
  },
  profileHeroText: {
    marginLeft: 12,
    flex: 1
  },
  profileName: {
    fontSize: 18,
    fontWeight: "800",
    color: "#25362C"
  },
  profileMeta: {
    marginTop: 3,
    color: "#44594D",
    fontSize: 12
  },
  actionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 10
  },
  actionButton: {
    backgroundColor: DAWN_THEME.primarySoft,
    borderColor: DAWN_THEME.border,
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12
  },
  actionButtonText: {
    color: DAWN_THEME.primary,
    fontSize: 12,
    fontWeight: "700"
  },
  serviceCard: {
    backgroundColor: "#EFE6D7",
    borderColor: "#DDD1BE",
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginTop: 8
  },
  serviceTitle: {
    color: "#25362C",
    fontSize: 14,
    fontWeight: "700"
  },
  servicePrice: {
    color: "#2F6A4E",
    fontSize: 13,
    fontWeight: "800"
  },
  tags: {
    marginTop: 6,
    color: DAWN_THEME.primary,
    fontSize: 12,
    fontWeight: "600"
  },
  rating: {
    color: "#2F6A4E",
    fontWeight: "700"
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  rowWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 12
  },
  slotShowcaseCard: {
    backgroundColor: DAWN_THEME.card,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: "#A8C1B2",
    padding: 12,
    marginBottom: 12
  },
  slotCountBadge: {
    color: "#2F6A4E",
    fontSize: 13,
    fontWeight: "800",
    backgroundColor: "#E4ECE0",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999
  },
  slotPreviewRow: {
    marginTop: 8,
    backgroundColor: "#EFE6D7",
    borderColor: "#DDD1BE",
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 10
  },
  slotPreviewText: {
    color: "#25362C",
    fontSize: 13,
    fontWeight: "600"
  },
  slotPreviewLink: {
    marginTop: 4,
    color: "#2F6A4E",
    fontSize: 12,
    fontWeight: "700"
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginVertical: 8
  },
  monthSelector: {
    marginTop: 2,
    marginBottom: 6
  },
  monthSelectorContent: {
    paddingRight: 8
  },
  monthSelectorChip: {
    marginRight: 8
  },
  timePickerTrigger: {
    marginTop: 6,
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#C7BCA8",
    backgroundColor: "#FBF7EF",
    paddingHorizontal: 12,
    paddingVertical: 10
  },
  timePickerTriggerText: {
    color: "#25362C",
    fontSize: 18,
    fontWeight: "800"
  },
  timePickerTriggerHint: {
    marginTop: 2,
    color: "#5F7E6E",
    fontSize: 12,
    fontWeight: "600"
  },
  addCategoryButton: {
    marginTop: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#2F6A4E",
    backgroundColor: "#E4ECE0",
    paddingVertical: 6,
    paddingHorizontal: 10
  },
  addCategoryButtonText: {
    color: "#2F6A4E",
    fontSize: 12,
    fontWeight: "800"
  },
  inlineCreateCard: {
    borderWidth: 1,
    borderColor: "#D3C6B2",
    borderRadius: 10,
    padding: 10,
    backgroundColor: "#EFE6D7",
    marginBottom: 8
  },
  calendarDayChip: {
    width: "30%",
    minWidth: 88,
    borderWidth: 1,
    borderColor: DAWN_THEME.border,
    borderRadius: 14,
    backgroundColor: DAWN_THEME.card,
    paddingVertical: 8,
    paddingHorizontal: 8,
    alignItems: "center"
  },
  calendarDayChipActive: {
    backgroundColor: "#2F6A4E",
    borderColor: "#2F6A4E"
  },
  calendarDayChipText: {
    color: "#2F5C48",
    fontSize: 11,
    fontWeight: "700"
  },
  calendarDayChipTextActive: {
    color: "#FBF7EF",
    fontSize: 11,
    fontWeight: "700"
  },
  detailPanel: {
    marginTop: 8,
    backgroundColor: DAWN_THEME.card,
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: DAWN_THEME.border
  },
  detailTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#25362C",
    marginBottom: 8
  },
  marginTop: {
    marginTop: 12
  },
  slotButton: {
    backgroundColor: "#2F6A4E",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 8
  },
  slotButtonText: {
    color: "#FBF7EF",
    fontWeight: "700",
    fontSize: 13
  },
  slotDetailCard: {
    backgroundColor: "#EFE6D7",
    borderColor: "#DDD1BE",
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginTop: 8
  },
  slotDetailTitle: {
    color: "#25362C",
    fontSize: 14,
    fontWeight: "700"
  },
  reviewCard: {
    marginTop: 8,
    backgroundColor: "#EFE6D7",
    borderColor: "#DDD1BE",
    borderWidth: 1,
    borderRadius: 10,
    padding: 10
  },
  reviewHeadline: {
    color: "#25362C",
    fontSize: 13,
    fontWeight: "700"
  },
  reviewDate: {
    color: "#6B7D72",
    fontSize: 12
  },
  dashboardBookingCard: {
    marginTop: 10,
    backgroundColor: "#EFE6D7",
    borderColor: "#DDD1BE",
    borderWidth: 1,
    borderRadius: 10,
    padding: 10
  },
  dashboardStatus: {
    color: "#2F6A4E",
    fontSize: 12,
    fontWeight: "800"
  },
  slotManagementRow: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E2D9C9",
    paddingBottom: 6
  },
  slotManagementCard: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#DDD3C1",
    borderRadius: 14,
    padding: 8,
    backgroundColor: DAWN_THEME.card
  },
  slotMetaBlock: {
    flex: 1,
    paddingRight: 8
  },
  slotActionColumn: {
    alignItems: "flex-end",
    justifyContent: "center",
    gap: 10
  },
  quickEditText: {
    color: "#2F6A4E",
    fontSize: 12,
    fontWeight: "700"
  },
  inlineSlotEditCard: {
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#E1D7C6",
    paddingTop: 8
  },
  removeText: {
    color: DAWN_THEME.destructive,
    fontSize: 12,
    fontWeight: "700"
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(12, 23, 18, 0.42)",
    justifyContent: "center",
    padding: 18
  },
  modalCard: {
    backgroundColor: DAWN_THEME.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: DAWN_THEME.border,
    padding: 14
  },
  timeWheelRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12
  },
  timeWheelColumn: {
    flex: 1
  },
  timeWheelLabel: {
    color: "#3A5F4D",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 6
  },
  timeWheelList: {
    height: TIME_WHEEL_VISIBLE_ROWS * TIME_WHEEL_ITEM_HEIGHT,
    borderWidth: 1,
    borderColor: "#D9CCB8",
    borderRadius: 12,
    backgroundColor: "#EFE6D7"
  },
  timeWheelContent: {
    paddingVertical: TIME_WHEEL_ITEM_HEIGHT
  },
  timeWheelItem: {
    height: TIME_WHEEL_ITEM_HEIGHT,
    alignItems: "center",
    justifyContent: "center"
  },
  timeWheelItemActive: {
    backgroundColor: "#E4ECE0"
  },
  timeWheelText: {
    color: "#486455",
    fontSize: 18,
    fontWeight: "600"
  },
  timeWheelTextActive: {
    color: "#2F6A4E",
    fontSize: 20,
    fontWeight: "800"
  },
  chip: {
    borderWidth: 1,
    borderColor: DAWN_THEME.border,
    backgroundColor: DAWN_THEME.card,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14
  },
  chipActive: {
    backgroundColor: "#2F6A4E",
    borderColor: "#2F6A4E"
  },
  chipText: {
    color: "#2F5C48",
    fontWeight: "600",
    fontSize: 12
  },
  chipTextActive: {
    color: "#FBF7EF",
    fontWeight: "700",
    fontSize: 12
  },
  primaryButton: {
    marginTop: 10,
    backgroundColor: DAWN_THEME.primary,
    borderRadius: 14,
    paddingVertical: 11,
    alignItems: "center"
  },
  primaryButtonWide: {
    flex: 1,
    marginTop: 10,
    backgroundColor: DAWN_THEME.primary,
    borderRadius: 14,
    paddingVertical: 11,
    alignItems: "center"
  },
  buttonDisabled: {
    opacity: 0.5
  },
  primaryButtonText: {
    color: "#FBF7EF",
    fontWeight: "700"
  },
  secondaryButton: {
    marginTop: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: DAWN_THEME.primary,
    paddingVertical: 8,
    alignItems: "center"
  },
  secondaryButtonWide: {
    flex: 1,
    marginTop: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: DAWN_THEME.primary,
    paddingVertical: 8,
    alignItems: "center"
  },
  secondaryButtonText: {
    color: "#2F6A4E",
    fontWeight: "700"
  },
  ratingDone: {
    marginTop: 10,
    color: "#2F6A4E",
    fontWeight: "700"
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: DAWN_THEME.card,
    borderTopWidth: 1,
    borderTopColor: DAWN_THEME.border,
    paddingVertical: 10,
    paddingHorizontal: 8
  },
  tabButton: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 9,
    alignItems: "center",
    marginHorizontal: 2
  },
  tabButtonActive: {
    backgroundColor: DAWN_THEME.primary
  },
  tabText: {
    color: DAWN_THEME.primary,
    fontSize: 11,
    fontWeight: "700"
  },
  tabTextActive: {
    color: "#FBF7EF",
    fontSize: 11,
    fontWeight: "700"
  }
});

export default App;
