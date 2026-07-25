import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Tag,
  Image as ImageIcon,
  FolderTree,
  Boxes,
  Star,
  FileBarChart,
  Settings,
  CreditCard,
  Truck,
  Bell,
  LogOut,
  Plus,
  Edit2,
  Trash2,
  Search,
  Filter,
  Eye,
  EyeOff,
  Check,
  X,
  Printer,
  Download,
  AlertTriangle,
  TrendingUp,
  DollarSign,
  ArrowUpRight,
  ChevronDown,
  Sparkles,
  Copy,
  ExternalLink,
  ShieldCheck,
  Smartphone,
  RefreshCw,
  Sliders,
  CheckCircle2,
  ChevronRight,
  Upload,
  Globe,
  Lock,
  Mail,
  MapPin,
  Phone,
  User,
  KeyRound,
  Send,
  UserCheck,
  Loader2
} from 'lucide-react';

import {
  Product,
  ColorOption,
  Review,
  Banner,
  Order,
  Coupon,
  CategoryItem,
  StoreSettings,
  CustomerUser,
  AdminNotification,
  OrderStatus
} from '../types';
import { SingleImageUploader, MultipleImageUploader } from './ImageUploader';

interface AdminDashboardProps {
  productsList: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  bannersList: Banner[];
  onUpdateBanners: (banners: Banner[]) => void;
  categoriesList: CategoryItem[];
  onUpdateCategories: (categories: CategoryItem[]) => void;
  couponsList: Coupon[];
  onUpdateCoupons: (coupons: Coupon[]) => void;
  reviewsList: Review[];
  onUpdateReviews: (reviews: Review[]) => void;
  ordersList: Order[];
  onUpdateOrderStatus: (
    orderId: string,
    status: OrderStatus,
    awb?: string,
    courier?: string
  ) => void;
  storeSettings: StoreSettings;
  onUpdateStoreSettings: (settings: StoreSettings) => void;
  customersList: CustomerUser[];
  notificationsList: AdminNotification[];
  onMarkNotificationRead: (id: string) => void;
  whatsappNumber?: string;
  onUpdateWhatsappNumber?: (num: string) => void;
  onClose: () => void;
}

const PRESET_STOCK_IMAGES = [
  { name: 'South Indian Hero Campaign', url: '/src/assets/images/south_indian_hero_banner_1784941753573.jpg' },
  { name: 'South Indian Kurti Silk', url: '/src/assets/images/south_indian_kurti_model_1784941767427.jpg' },
  { name: 'South Indian Maxi Dress', url: '/src/assets/images/south_indian_maxi_model_1784941785048.jpg' },
  { name: 'South Indian Co-ord Set', url: '/src/assets/images/south_indian_coord_model_1784941798345.jpg' },
  { name: 'South Indian Anarkali Royal', url: '/src/assets/images/south_indian_anarkali_model_1784941810834.jpg' },
  { name: 'South Indian Party Wear Royal', url: '/src/assets/images/south_indian_partywear_model_1784942848812.jpg' }
];

export default function AdminDashboard({
  productsList,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  bannersList,
  onUpdateBanners,
  categoriesList,
  onUpdateCategories,
  couponsList,
  onUpdateCoupons,
  reviewsList,
  onUpdateReviews,
  ordersList,
  onUpdateOrderStatus,
  storeSettings,
  onUpdateStoreSettings,
  customersList,
  notificationsList,
  onMarkNotificationRead,
  onClose,
}: AdminDashboardProps) {
  // Authentication & Admin Setup States
  const [checkingSetup, setCheckingSetup] = useState(true);
  const [isSetupCompleted, setIsSetupCompleted] = useState(false);
  const [registeredAdminEmail, setRegisteredAdminEmail] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authSuccessMsg, setAuthSuccessMsg] = useState('');

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Setup Form State ("Create Admin Account")
  const [setupFullName, setSetupFullName] = useState('');
  const [setupEmail, setSetupEmail] = useState('');
  const [setupPassword, setSetupPassword] = useState('');
  const [setupConfirmPassword, setSetupConfirmPassword] = useState('');

  // Email Verification & Password Reset States
  const [isPendingVerification, setIsPendingVerification] = useState(false);
  const [unverifiedUserEmail, setUnverifiedUserEmail] = useState('');
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetError, setResetError] = useState('');
  const [resetSuccess, setResetSuccess] = useState('');

  // Dashboard Active Tab
  type TabType =
    | 'overview'
    | 'products'
    | 'orders'
    | 'customers'
    | 'coupons'
    | 'banners'
    | 'categories'
    | 'inventory'
    | 'reviews'
    | 'reports'
    | 'settings'
    | 'payment'
    | 'shipping'
    | 'notifications';

  const [activeTab, setActiveTab] = useState<TabType>('overview');

  // Search and Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  // Modal States
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState<Partial<Product>>({
    id: '',
    name: '',
    brand: 'KEE! Atelier',
    sku: '',
    tagline: '',
    collection: 'Kurtis',
    price: 3999,
    originalPrice: 4999,
    images: [''],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [{ name: 'Imperial Gold', value: '#D4AF37' }],
    fabric: '100% Pure Handloom Raw Silk',
    washCare: 'Dry Clean Only',
    stock: 10,
    description: '',
    tags: ['RawSilk', 'Festival', 'Designer'],
    isNew: true,
    isBestSeller: false,
    isFeatured: false,
    isHide: false,
    soldOut: false,
    rating: 5.0,
    reviews: []
  });

  // Color option form helpers
  const [newColorName, setNewColorName] = useState('');
  const [newColorValue, setNewColorValue] = useState('#D4AF37');

  // Order Details / Tracking / Printing Modals
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [trackingAWBInput, setTrackingAWBInput] = useState('');
  const [trackingCourierInput, setTrackingCourierInput] = useState('');
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showShippingLabelModal, setShowShippingLabelModal] = useState(false);

  // Customer Detail Modal
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerUser | null>(null);

  // Coupon Form State
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [editingCouponId, setEditingCouponId] = useState<string | null>(null);
  const [couponForm, setCouponForm] = useState<Partial<Coupon>>({
    id: '',
    code: '',
    discountType: 'percentage',
    discountValue: 10,
    minOrderValue: 2000,
    expiryDate: '2026-12-31',
    usageLimit: 500,
    usedCount: 0,
    isActive: true
  });

  // Banner Form State
  const [showBannerModal, setShowBannerModal] = useState(false);
  const [editingBannerId, setEditingBannerId] = useState<string | null>(null);
  const [bannerForm, setBannerForm] = useState<Partial<Banner>>({
    id: '',
    title: '',
    subtitle: '',
    image: '',
    ctaText: 'Explore Collection',
    ctaView: 'shop',
    ctaArg: '',
    isActive: true
  });

  // Category Form State
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [categoryForm, setCategoryForm] = useState<Partial<CategoryItem>>({
    id: '',
    name: '',
    slug: '',
    image: '',
    description: ''
  });

  // Settings State Form
  const [settingsForm, setSettingsForm] = useState<StoreSettings>(storeSettings);

  useEffect(() => {
    setSettingsForm(storeSettings);
  }, [storeSettings]);

  // Inventory Bulk Stock Editor state
  const [stockEdits, setStockEdits] = useState<{ [productId: string]: number }>({});

  // 1. Check if Admin Setup is Completed on Firestore
  useEffect(() => {
    async function checkAdminConfig() {
      setCheckingSetup(true);
      try {
        const docRef = doc(db, 'admin_settings', 'config');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data()?.isSetup === true) {
          setIsSetupCompleted(true);
          const email = docSnap.data()?.adminEmail || '';
          setRegisteredAdminEmail(email);
          localStorage.setItem('kee_admin_setup_completed', 'true');
          localStorage.setItem('kee_registered_admin_email', email);
        } else {
          const localSetup = localStorage.getItem('kee_admin_setup_completed');
          const localEmail = localStorage.getItem('kee_registered_admin_email');
          if (localSetup === 'true' && localEmail) {
            setIsSetupCompleted(true);
            setRegisteredAdminEmail(localEmail);
          } else {
            setIsSetupCompleted(false);
          }
        }
      } catch (err) {
        console.warn('Could not query admin_settings from Firestore:', err);
        const localSetup = localStorage.getItem('kee_admin_setup_completed');
        const localEmail = localStorage.getItem('kee_registered_admin_email');
        if (localSetup === 'true' && localEmail) {
          setIsSetupCompleted(true);
          setRegisteredAdminEmail(localEmail);
        } else {
          setIsSetupCompleted(false);
        }
      } finally {
        setCheckingSetup(false);
      }
    }

    checkAdminConfig();
  }, []);

  // 2. Firebase Auth State Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          await user.reload();
        } catch (e) {
          console.warn('Auth user reload error:', e);
        }

        const currentUser = auth.currentUser || user;
        const userEmail = (currentUser.email || '').toLowerCase().trim();
        const targetAdminEmail = (
          registeredAdminEmail || localStorage.getItem('kee_registered_admin_email') || ''
        ).toLowerCase().trim();

        // If admin account setup is done, verify this is the registered admin email
        if (targetAdminEmail && userEmail !== targetAdminEmail) {
          await signOut(auth);
          setIsAuthenticated(false);
          setAuthError('Access denied: Only the registered administrator email can access this portal.');
          return;
        }

        if (!currentUser.emailVerified) {
          setIsAuthenticated(false);
          setIsPendingVerification(true);
          setUnverifiedUserEmail(userEmail);
        } else {
          setIsAuthenticated(true);
          setIsPendingVerification(false);
          setAuthError('');
        }
      } else {
        setIsAuthenticated(false);
      }
    });

    return () => unsubscribe();
  }, [registeredAdminEmail]);

  // 3. Auto Logout on 15 Minutes Inactivity
  const lastActivityRef = useRef(Date.now());

  useEffect(() => {
    if (!isAuthenticated) return;

    const updateActivity = () => {
      lastActivityRef.current = Date.now();
    };

    window.addEventListener('mousemove', updateActivity);
    window.addEventListener('keydown', updateActivity);
    window.addEventListener('click', updateActivity);
    window.addEventListener('scroll', updateActivity);

    const INACTIVITY_TIMEOUT_MS = 15 * 60 * 1000; // 15 Minutes
    const interval = setInterval(async () => {
      if (Date.now() - lastActivityRef.current >= INACTIVITY_TIMEOUT_MS) {
        try {
          await signOut(auth);
        } catch (e) {
          console.warn('Signout error during inactivity:', e);
        }
        setIsAuthenticated(false);
        window.showToast?.('Session expired due to 15 minutes of inactivity.', 'warning');
      }
    }, 30000);

    return () => {
      window.removeEventListener('mousemove', updateActivity);
      window.removeEventListener('keydown', updateActivity);
      window.removeEventListener('click', updateActivity);
      window.removeEventListener('scroll', updateActivity);
      clearInterval(interval);
    };
  }, [isAuthenticated]);

  // 4. First Setup Handler ("Create Admin Account")
  const handleCreateAdminAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccessMsg('');

    if (!setupFullName.trim()) {
      setAuthError('Please enter your full name.');
      return;
    }
    if (!setupEmail.trim() || !setupEmail.includes('@')) {
      setAuthError('Please enter a valid email address.');
      return;
    }
    if (!setupPassword || setupPassword.length < 6) {
      setAuthError('Password must be at least 6 characters long.');
      return;
    }
    if (setupPassword !== setupConfirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }

    setAuthLoading(true);

    try {
      const emailClean = setupEmail.trim().toLowerCase();
      const cred = await createUserWithEmailAndPassword(auth, emailClean, setupPassword);

      if (cred.user) {
        await updateProfile(cred.user, { displayName: setupFullName.trim() });
        await sendEmailVerification(cred.user);

        const configData = {
          isSetup: true,
          adminEmail: emailClean,
          adminUid: cred.user.uid,
          adminName: setupFullName.trim(),
          createdAt: new Date().toISOString()
        };

        try {
          await setDoc(doc(db, 'admin_settings', 'config'), configData);
        } catch (docErr) {
          console.warn('Firestore config write error:', docErr);
        }

        localStorage.setItem('kee_admin_setup_completed', 'true');
        localStorage.setItem('kee_registered_admin_email', emailClean);

        setIsSetupCompleted(true);
        setRegisteredAdminEmail(emailClean);
        setIsPendingVerification(true);
        setUnverifiedUserEmail(emailClean);
        setAuthSuccessMsg(
          `Admin account created! A verification email has been sent to ${emailClean}. Please verify your email before logging in.`
        );
        window.showToast?.('Admin account created! Please verify your email.', 'success');
      }
    } catch (err: any) {
      console.error('Create Admin Account error:', err);
      if (err.code === 'auth/email-already-in-use') {
        setAuthError('This email is already registered. Please sign in instead.');
      } else if (err.code === 'auth/invalid-email') {
        setAuthError('Invalid email format.');
      } else if (err.code === 'auth/weak-password') {
        setAuthError('Password is too weak. Please use at least 6 characters.');
      } else {
        setAuthError(err.message || 'Failed to create administrator account.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  // 5. Sign In Handler
  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccessMsg('');

    if (!loginEmail.trim() || !loginPassword) {
      setAuthError('Please enter both email address and password.');
      return;
    }

    setAuthLoading(true);

    try {
      const emailClean = loginEmail.trim().toLowerCase();
      const targetAdminEmail = (
        registeredAdminEmail || localStorage.getItem('kee_registered_admin_email') || ''
      ).toLowerCase().trim();

      if (targetAdminEmail && emailClean !== targetAdminEmail) {
        setAuthError('Access denied: Only the registered administrator email can log in.');
        setAuthLoading(false);
        return;
      }

      const cred = await signInWithEmailAndPassword(auth, emailClean, loginPassword);

      if (cred.user) {
        await cred.user.reload();

        if (!cred.user.emailVerified) {
          setIsPendingVerification(true);
          setUnverifiedUserEmail(emailClean);
          setIsAuthenticated(false);
          setAuthError('Your email address is not verified yet. Please check your email inbox.');
        } else {
          setIsAuthenticated(true);
          setIsPendingVerification(false);
          setLoginPassword('');
          window.showToast?.('Welcome back, Atelier Admin', 'success');
        }
      }
    } catch (err: any) {
      console.error('Sign in error:', err);
      if (
        err.code === 'auth/wrong-password' ||
        err.code === 'auth/invalid-credential' ||
        err.code === 'auth/user-not-found'
      ) {
        setAuthError('Invalid email address or password.');
      } else if (err.code === 'auth/too-many-requests') {
        setAuthError('Too many failed attempts. Please wait a few minutes before trying again.');
      } else {
        setAuthError(err.message || 'Authentication failed. Please verify credentials.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  // 6. Check Verification Button Handler
  const handleCheckVerification = async () => {
    setAuthLoading(true);
    setAuthError('');
    try {
      if (auth.currentUser) {
        await auth.currentUser.reload();
        if (auth.currentUser.emailVerified) {
          setIsAuthenticated(true);
          setIsPendingVerification(false);
          window.showToast?.('Email verified! Access granted.', 'success');
        } else {
          setAuthError('Email is not verified yet. Please check your inbox and click the verification link.');
        }
      } else {
        setAuthError('Session expired. Please log in with your credentials.');
        setIsPendingVerification(false);
      }
    } catch (err: any) {
      setAuthError(err.message || 'Could not verify status.');
    } finally {
      setAuthLoading(false);
    }
  };

  // 7. Resend Verification Link Handler
  const handleResendVerificationEmail = async () => {
    setAuthLoading(true);
    setAuthError('');
    setAuthSuccessMsg('');
    try {
      if (auth.currentUser) {
        await sendEmailVerification(auth.currentUser);
        setAuthSuccessMsg('A new verification email has been sent. Please check your inbox.');
        window.showToast?.('Verification email sent!', 'info');
      } else {
        setAuthError('No active user session. Please sign in with your email and password.');
      }
    } catch (err: any) {
      if (err.code === 'auth/too-many-requests') {
        setAuthError('Please wait a moment before requesting another verification email.');
      } else {
        setAuthError(err.message || 'Failed to send verification email.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  // 8. Forgot Password Handler
  const handleSendPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetError('');
    setResetSuccess('');

    if (!resetEmail.trim() || !resetEmail.includes('@')) {
      setResetError('Please enter a valid email address.');
      return;
    }

    const emailClean = resetEmail.trim().toLowerCase();
    const targetAdminEmail = (
      registeredAdminEmail || localStorage.getItem('kee_registered_admin_email') || ''
    ).toLowerCase().trim();

    if (targetAdminEmail && emailClean !== targetAdminEmail) {
      setResetError('Only the registered administrator email address can request a password reset.');
      return;
    }

    setResetLoading(true);
    try {
      await sendPasswordResetEmail(auth, emailClean);
      setResetSuccess(`Password reset email sent to ${emailClean}. Check your inbox for instructions.`);
      window.showToast?.('Password reset link sent!', 'success');
    } catch (err: any) {
      console.error('Password reset error:', err);
      if (err.code === 'auth/user-not-found') {
        setResetError('No account found for this email address.');
      } else {
        setResetError(err.message || 'Failed to send password reset email.');
      }
    } finally {
      setResetLoading(false);
    }
  };

  // 9. Logout Handler
  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.warn('Signout warning:', err);
    }
    setIsAuthenticated(false);
    setIsPendingVerification(false);
    setShowForgotPasswordModal(false);
    setLoginEmail('');
    setLoginPassword('');
    localStorage.removeItem('kee_admin_auth');
    window.showToast?.('Logged out successfully', 'info');
  };

  // Product Submission
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.id || !productForm.name || !productForm.price) {
      window.showToast?.('Product ID, Name, and Price are required.', 'warning');
      return;
    }

    const submission: Product = {
      id: productForm.id.trim(),
      sku: productForm.sku || productForm.id,
      brand: productForm.brand || 'KEE!',
      name: productForm.name,
      tagline: productForm.tagline || '',
      collection: productForm.collection as any,
      price: Number(productForm.price),
      originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : undefined,
      images: productForm.images?.filter((img) => img.trim() !== '') || [],
      sizes: productForm.sizes || ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      colors: productForm.colors || [],
      fabric: productForm.fabric || '100% Pure Raw Silk',
      washCare: productForm.washCare || 'Dry Clean Only',
      stock: Number(productForm.stock),
      description: productForm.description || '',
      tags: productForm.tags || [],
      isNew: !!productForm.isNew,
      isBestSeller: !!productForm.isBestSeller,
      isFeatured: !!productForm.isFeatured,
      isHide: !!productForm.isHide,
      soldOut: Number(productForm.stock) <= 0 || !!productForm.soldOut,
      rating: productForm.rating || 5.0,
      reviews: productForm.reviews || []
    };

    if (editingProductId) {
      onUpdateProduct(submission);
      window.showToast?.(`Product "${submission.name}" updated`, 'success');
    } else {
      if (productsList.some((p) => p.id === submission.id)) {
        window.showToast?.('A product with this ID/SKU already exists.', 'error');
        return;
      }
      onAddProduct(submission);
      window.showToast?.(`Product "${submission.name}" added`, 'success');
    }

    setShowProductModal(false);
    setEditingProductId(null);
  };

  // Quick Inline Toggles
  const toggleHideProduct = (product: Product) => {
    const updated = { ...product, isHide: !product.isHide };
    onUpdateProduct(updated);
    window.showToast?.(
      updated.isHide ? `Hidden "${product.name}"` : `Shown "${product.name}"`,
      'info'
    );
  };

  const toggleSoldOutProduct = (product: Product) => {
    const isNowSoldOut = !product.soldOut;
    const updated = {
      ...product,
      soldOut: isNowSoldOut,
      stock: isNowSoldOut ? 0 : product.stock > 0 ? product.stock : 10
    };
    onUpdateProduct(updated);
    window.showToast?.(
      isNowSoldOut ? `Marked "${product.name}" as Sold Out` : `Restocked "${product.name}"`,
      'info'
    );
  };

  // Image Upload Handler (convert to Data URL)
  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setProductForm((prev) => ({
            ...prev,
            images: [...(prev.images || []).filter((i) => i.trim() !== ''), result]
          }));
        }
      };
      reader.readAsDataURL(file as Blob);
    });
  };

  // Coupon Submission
  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponForm.code || !couponForm.discountValue) {
      window.showToast?.('Coupon Code and Value are required.', 'warning');
      return;
    }

    const newCoupon: Coupon = {
      id: couponForm.id || `coup-${Date.now()}`,
      code: couponForm.code.toUpperCase().trim(),
      discountType: couponForm.discountType || 'percentage',
      discountValue: Number(couponForm.discountValue),
      minOrderValue: Number(couponForm.minOrderValue) || 0,
      expiryDate: couponForm.expiryDate || '2026-12-31',
      usageLimit: Number(couponForm.usageLimit) || 100,
      usedCount: couponForm.usedCount || 0,
      isActive: couponForm.isActive !== undefined ? couponForm.isActive : true
    };

    if (editingCouponId) {
      const updated = couponsList.map((c) => (c.id === editingCouponId ? newCoupon : c));
      onUpdateCoupons(updated);
      window.showToast?.(`Coupon ${newCoupon.code} updated`, 'success');
    } else {
      onUpdateCoupons([...couponsList, newCoupon]);
      window.showToast?.(`Coupon ${newCoupon.code} created`, 'success');
    }
    setShowCouponModal(false);
    setEditingCouponId(null);
  };

  // Banner Submission
  const handleBannerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bannerForm.title || !bannerForm.image) {
      window.showToast?.('Banner Title and Image URL are required.', 'warning');
      return;
    }

    const newBanner: Banner = {
      id: bannerForm.id || `banner-${Date.now()}`,
      title: bannerForm.title,
      subtitle: bannerForm.subtitle || '',
      image: bannerForm.image,
      ctaText: bannerForm.ctaText || 'Explore Collection',
      ctaView: bannerForm.ctaView || 'shop',
      ctaArg: bannerForm.ctaArg || '',
      isActive: bannerForm.isActive !== undefined ? bannerForm.isActive : true
    };

    if (editingBannerId) {
      const updated = bannersList.map((b) => (b.id === editingBannerId ? newBanner : b));
      onUpdateBanners(updated);
      window.showToast?.('Banner updated', 'success');
    } else {
      onUpdateBanners([...bannersList, newBanner]);
      window.showToast?.('New banner added', 'success');
    }
    setShowBannerModal(false);
    setEditingBannerId(null);
  };

  // Category Submission
  const handleCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryForm.name) {
      window.showToast?.('Category Name is required.', 'warning');
      return;
    }

    const newCat: CategoryItem = {
      id: categoryForm.id || `cat-${Date.now()}`,
      name: categoryForm.name,
      slug: categoryForm.slug || categoryForm.name.toLowerCase().replace(/\s+/g, '-'),
      image: categoryForm.image || '/src/assets/images/south_indian_hero_banner_1784941753573.jpg',
      description: categoryForm.description || ''
    };

    if (editingCategoryId) {
      const updated = categoriesList.map((c) => (c.id === editingCategoryId ? newCat : c));
      onUpdateCategories(updated);
      window.showToast?.(`Category "${newCat.name}" updated`, 'success');
    } else {
      onUpdateCategories([...categoriesList, newCat]);
      window.showToast?.(`Category "${newCat.name}" created`, 'success');
    }
    setShowCategoryModal(false);
    setEditingCategoryId(null);
  };

  // Export Data to CSV
  const downloadCSV = (type: 'orders' | 'products' | 'customers') => {
    let csvContent = '';
    let filename = `kee_${type}_export_${new Date().toISOString().slice(0, 10)}.csv`;

    if (type === 'orders') {
      csvContent = 'Order ID,Date,Customer,Phone,Total,Payment,Status,Tracking\n';
      ordersList.forEach((o) => {
        csvContent += `"${o.orderId}","${o.date}","${o.customer.fullName}","${o.customer.phone}","₹${o.pricing.grandTotal}","${o.payment.method}","${o.status}","${o.trackingAWB || 'N/A'}"\n`;
      });
    } else if (type === 'products') {
      csvContent = 'ID,Name,Category,Price,Stock,Status\n';
      productsList.forEach((p) => {
        csvContent += `"${p.id}","${p.name}","${p.collection}","₹${p.price}","${p.stock}","${p.isHide ? 'Hidden' : 'Visible'}"\n`;
      });
    } else if (type === 'customers') {
      csvContent = 'ID,Name,Email,Phone,City,TotalSpent,OrdersCount\n';
      customersList.forEach((c) => {
        csvContent += `"${c.id}","${c.fullName}","${c.email}","${c.phone}","${c.city || ''}","₹${c.totalSpent || 0}","${c.ordersCount || 0}"\n`;
      });
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.showToast?.(`Downloaded ${type} CSV report`, 'success');
  };

  // Calculations for KPI Cards
  const totalRevenue = ordersList.reduce((acc, o) => acc + (o.pricing?.grandTotal || 0), 0);
  const pendingOrdersCount = ordersList.filter((o) => o.status === 'Pending').length;
  const deliveredOrdersCount = ordersList.filter((o) => o.status === 'Delivered').length;
  const lowStockProductsCount = productsList.filter((p) => p.stock < 5).length;
  const outOfStockCount = productsList.filter((p) => p.stock <= 0 || p.soldOut).length;

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 bg-[#0A0A0A] text-white flex items-center justify-center p-4 overflow-y-auto">
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-[#141414] border border-[#D4AF37]/30 rounded-2xl p-6 sm:p-8 shadow-2xl relative z-10 my-8"
        >
          {/* Header Badge */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] mb-3 border border-[#D4AF37]/30 shadow-inner">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-serif tracking-wide text-[#F5F5F5] uppercase">
              KEE! <span className="text-[#D4AF37]">Atelier Admin</span>
            </h1>
            <p className="text-[11px] text-stone-400 mt-1 uppercase tracking-widest font-medium">
              Protected Administrator Portal
            </p>
          </div>

          {/* 1. Checking Setup Loading State */}
          {checkingSetup ? (
            <div className="py-12 text-center space-y-3">
              <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin mx-auto" />
              <p className="text-xs text-stone-400 uppercase tracking-wider">
                Verifying Security Configuration...
              </p>
            </div>
          ) : !isSetupCompleted ? (
            /* 2. FIRST SETUP FLOW: Create Admin Account */
            <div>
              <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-xl p-4 mb-6">
                <div className="flex items-start gap-3">
                  <UserCheck className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                      First-Time Admin Setup
                    </h3>
                    <p className="text-[11px] text-stone-300 mt-1 leading-relaxed">
                      No admin account exists yet. Create your primary administrator account below. After setup, new account creation will be permanently disabled.
                    </p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleCreateAdminAccount} className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5 font-medium">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3 w-4 h-4 text-stone-500" />
                    <input
                      type="text"
                      value={setupFullName}
                      onChange={(e) => setSetupFullName(e.target.value)}
                      placeholder="Primary Administrator"
                      className="w-full pl-10 pr-4 py-2.5 bg-[#1F1F1F] border border-stone-800 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5 font-medium">
                    Admin Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3 w-4 h-4 text-stone-500" />
                    <input
                      type="email"
                      value={setupEmail}
                      onChange={(e) => setSetupEmail(e.target.value)}
                      placeholder="admin@yourdomain.com"
                      className="w-full pl-10 pr-4 py-2.5 bg-[#1F1F1F] border border-stone-800 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5 font-medium">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3 w-4 h-4 text-stone-500" />
                    <input
                      type="password"
                      value={setupPassword}
                      onChange={(e) => setSetupPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full pl-10 pr-4 py-2.5 bg-[#1F1F1F] border border-stone-800 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      minLength={6}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5 font-medium">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3 w-4 h-4 text-stone-500" />
                    <input
                      type="password"
                      value={setupConfirmPassword}
                      onChange={(e) => setSetupConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      className="w-full pl-10 pr-4 py-2.5 bg-[#1F1F1F] border border-stone-800 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      minLength={6}
                      required
                    />
                  </div>
                </div>

                {authError && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg text-xs flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{authError}</span>
                  </div>
                )}

                {authSuccessMsg && (
                  <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-3 rounded-lg text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{authSuccessMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-3 bg-[#D4AF37] hover:bg-[#C5A059] disabled:opacity-50 text-black font-semibold rounded-lg text-xs transition tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/20 cursor-pointer mt-2"
                >
                  {authLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Creating Account...
                    </>
                  ) : (
                    <>
                      <UserCheck className="w-4 h-4" /> Create Admin Account
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : isPendingVerification ? (
            /* 3. EMAIL VERIFICATION PENDING SCREEN */
            <div className="space-y-5 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
                <Mail className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="text-base font-serif text-white">Email Verification Needed</h3>
                <p className="text-xs text-stone-300 mt-2 leading-relaxed">
                  A verification link was sent to{' '}
                  <span className="font-semibold text-[#D4AF37] break-all">{unverifiedUserEmail || registeredAdminEmail}</span>.
                  Please check your inbox and verify your email before entering the portal.
                </p>
              </div>

              {authError && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg text-xs flex items-center gap-2 text-left">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              {authSuccessMsg && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-3 rounded-lg text-xs flex items-center gap-2 text-left">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{authSuccessMsg}</span>
                </div>
              )}

              <div className="space-y-2 pt-2">
                <button
                  onClick={handleCheckVerification}
                  disabled={authLoading}
                  className="w-full py-2.5 bg-[#D4AF37] hover:bg-[#C5A059] disabled:opacity-50 text-black font-semibold rounded-lg text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  {authLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                  I Have Verified My Email
                </button>

                <button
                  onClick={handleResendVerificationEmail}
                  disabled={authLoading}
                  className="w-full py-2.5 bg-[#1F1F1F] hover:bg-[#2A2A2A] text-stone-300 font-medium rounded-lg text-xs border border-stone-800 flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" /> Resend Verification Email
                </button>
              </div>

              <div className="pt-3 border-t border-stone-800">
                <button
                  onClick={handleLogout}
                  className="text-xs text-stone-400 hover:text-stone-200 transition"
                >
                  Sign in with a different account
                </button>
              </div>
            </div>
          ) : showForgotPasswordModal ? (
            /* 4. FORGOT PASSWORD SCREEN */
            <div>
              <div className="mb-5">
                <h3 className="text-base font-serif text-white">Reset Password</h3>
                <p className="text-xs text-stone-400 mt-1">
                  Enter your registered administrator email address to receive a password reset link.
                </p>
              </div>

              <form onSubmit={handleSendPasswordReset} className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5 font-medium">
                    Registered Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3 w-4 h-4 text-stone-500" />
                    <input
                      type="email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      placeholder="admin@yourdomain.com"
                      className="w-full pl-10 pr-4 py-2.5 bg-[#1F1F1F] border border-stone-800 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      required
                    />
                  </div>
                </div>

                {resetError && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg text-xs flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{resetError}</span>
                  </div>
                )}

                {resetSuccess && (
                  <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-3 rounded-lg text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{resetSuccess}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={resetLoading}
                  className="w-full py-2.5 bg-[#D4AF37] hover:bg-[#C5A059] disabled:opacity-50 text-black font-semibold rounded-lg text-xs tracking-wider uppercase flex items-center justify-center gap-2"
                >
                  {resetLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />}
                  Send Reset Link
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowForgotPasswordModal(false);
                    setResetError('');
                    setResetSuccess('');
                  }}
                  className="w-full py-2 text-xs text-stone-400 hover:text-stone-200 transition text-center block"
                >
                  ← Back to Login
                </button>
              </form>
            </div>
          ) : (
            /* 5. STANDARD ADMIN LOGIN FORM */
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-stone-300 mb-1.5 font-medium">
                  Admin Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 w-4 h-4 text-stone-500" />
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="Enter admin email"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#1F1F1F] border border-stone-800 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[11px] uppercase tracking-wider text-stone-300 font-medium">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForgotPasswordModal(true);
                      setResetEmail(loginEmail);
                    }}
                    className="text-[11px] text-[#D4AF37] hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 w-4 h-4 text-stone-500" />
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#1F1F1F] border border-stone-800 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    required
                  />
                </div>
              </div>

              {authError && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              {authSuccessMsg && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-3 rounded-lg text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{authSuccessMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 bg-[#D4AF37] hover:bg-[#C5A059] disabled:opacity-50 text-black font-semibold rounded-lg text-xs transition tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/20 cursor-pointer mt-2"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Authenticating...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" /> Sign In To Dashboard
                  </>
                )}
              </button>
            </form>
          )}

          <div className="mt-8 pt-6 border-t border-stone-800 text-center">
            <button
              onClick={onClose}
              className="text-xs text-stone-400 hover:text-stone-200 transition underline underline-offset-4"
            >
              ← Back to Main Website
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-stone-200 flex flex-col font-sans">
      {/* Top Admin Header Bar */}
      <header className="h-16 bg-[#161616] border-b border-stone-800 px-4 md:px-6 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-[#D4AF37] hover:bg-[#222] rounded-lg transition"
            title="Return to Website"
          >
            <Globe className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center font-bold text-sm">
              K
            </span>
            <div>
              <h1 className="font-serif font-bold text-white text-base tracking-wide flex items-center gap-2">
                KEE! <span className="text-[#D4AF37] text-xs px-2 py-0.5 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/30 font-sans uppercase">Admin Hub</span>
              </h1>
            </div>
          </div>
        </div>

        {/* Search & Actions */}
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block w-64">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-stone-500" />
            <input
              type="text"
              placeholder="Search catalog, orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 bg-[#222] border border-stone-700 rounded-lg text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          {/* Notifications Button */}
          <button
            onClick={() => setActiveTab('notifications')}
            className="relative p-2 text-stone-300 hover:text-[#D4AF37] hover:bg-[#222] rounded-lg transition"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {notificationsList.filter((n) => !n.read).length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
            )}
          </button>

          {/* Quick Preview Website */}
          <button
            onClick={onClose}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-[#222] hover:bg-[#2a2a2a] text-xs text-stone-300 rounded-lg border border-stone-700 transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Live Site
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg border border-red-500/20 text-xs transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Sidebar + Main Layout Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-16 md:w-64 bg-[#141414] border-r border-stone-800 flex flex-col justify-between shrink-0 overflow-y-auto">
          <div className="p-2 md:p-4 space-y-1">
            <p className="hidden md:block text-[10px] uppercase tracking-widest text-stone-500 px-3 mb-2 font-semibold">
              Main Navigation
            </p>

            <NavItem
              icon={LayoutDashboard}
              label="Overview"
              active={activeTab === 'overview'}
              onClick={() => setActiveTab('overview')}
            />
            <NavItem
              icon={Package}
              label="Products"
              badge={productsList.length}
              active={activeTab === 'products'}
              onClick={() => setActiveTab('products')}
            />
            <NavItem
              icon={ShoppingBag}
              label="Orders"
              badge={pendingOrdersCount > 0 ? `${pendingOrdersCount} new` : ordersList.length}
              badgeColor={pendingOrdersCount > 0 ? 'bg-[#D4AF37] text-black font-bold' : undefined}
              active={activeTab === 'orders'}
              onClick={() => setActiveTab('orders')}
            />
            <NavItem
              icon={Users}
              label="Customers"
              active={activeTab === 'customers'}
              onClick={() => setActiveTab('customers')}
            />
            <NavItem
              icon={Tag}
              label="Coupons"
              active={activeTab === 'coupons'}
              onClick={() => setActiveTab('coupons')}
            />
            <NavItem
              icon={ImageIcon}
              label="Banners"
              active={activeTab === 'banners'}
              onClick={() => setActiveTab('banners')}
            />
            <NavItem
              icon={FolderTree}
              label="Categories"
              active={activeTab === 'categories'}
              onClick={() => setActiveTab('categories')}
            />
            <NavItem
              icon={Boxes}
              label="Inventory"
              badge={lowStockProductsCount > 0 ? `${lowStockProductsCount} low` : undefined}
              badgeColor="bg-amber-500/20 text-amber-400"
              active={activeTab === 'inventory'}
              onClick={() => setActiveTab('inventory')}
            />
            <NavItem
              icon={Star}
              label="Reviews"
              active={activeTab === 'reviews'}
              onClick={() => setActiveTab('reviews')}
            />
            <NavItem
              icon={FileBarChart}
              label="Reports & Export"
              active={activeTab === 'reports'}
              onClick={() => setActiveTab('reports')}
            />

            <p className="hidden md:block text-[10px] uppercase tracking-widest text-stone-500 px-3 pt-4 mb-2 font-semibold">
              Store Config
            </p>

            <NavItem
              icon={Settings}
              label="Store Settings"
              active={activeTab === 'settings'}
              onClick={() => setActiveTab('settings')}
            />
            <NavItem
              icon={CreditCard}
              label="Payment Settings"
              active={activeTab === 'payment'}
              onClick={() => setActiveTab('payment')}
            />
            <NavItem
              icon={Truck}
              label="Shipping Rates"
              active={activeTab === 'shipping'}
              onClick={() => setActiveTab('shipping')}
            />
            <NavItem
              icon={Bell}
              label="Notifications"
              badge={notificationsList.filter((n) => !n.read).length || undefined}
              active={activeTab === 'notifications'}
              onClick={() => setActiveTab('notifications')}
            />
          </div>

          <div className="p-3 border-t border-stone-800 hidden md:block">
            <div className="bg-[#1C1C1C] rounded-lg p-3 border border-stone-800 text-xs">
              <div className="flex items-center gap-2 mb-1 text-[#D4AF37] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Atelier Live Sync
              </div>
              <p className="text-[11px] text-stone-400 leading-tight">
                Firebase Firestore Realtime Sync Active. Any product, banner, or stock changes update live.
              </p>
            </div>
          </div>
        </aside>

        {/* Main Content Workspace */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#0F0F0F]">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-serif text-white tracking-wide">
                      Executive Overview
                    </h2>
                    <p className="text-xs text-stone-400">
                      Real-time performance metrics and store management hub
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setEditingProductId(null);
                        setProductForm({
                          id: `KEE-${Date.now().toString().slice(-4)}`,
                          name: '',
                          collection: 'Kurtis',
                          price: 3999,
                          originalPrice: 4999,
                          images: [''],
                          sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
                          colors: [{ name: 'Imperial Gold', value: '#D4AF37' }],
                          fabric: '100% Pure Raw Silk',
                          washCare: 'Dry Clean Only',
                          stock: 10,
                          description: '',
                          isNew: true
                        });
                        setShowProductModal(true);
                      }}
                      className="px-3.5 py-2 bg-[#D4AF37] hover:bg-[#C5A059] text-black font-semibold rounded-lg text-xs transition flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      Add Product
                    </button>
                    <button
                      onClick={() => downloadCSV('orders')}
                      className="px-3.5 py-2 bg-[#222] hover:bg-[#2a2a2a] text-stone-200 border border-stone-700 rounded-lg text-xs transition flex items-center gap-1.5"
                    >
                      <Download className="w-4 h-4" />
                      Export CSV
                    </button>
                  </div>
                </div>

                {/* KPI Metrics Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <KpiCard
                    title="Total Revenue"
                    value={`₹${totalRevenue.toLocaleString()}`}
                    icon={DollarSign}
                    change="+18.4% vs last month"
                    color="border-[#D4AF37]/30"
                  />
                  <KpiCard
                    title="Total Orders"
                    value={ordersList.length.toString()}
                    icon={ShoppingBag}
                    subtitle={`${pendingOrdersCount} Pending Dispatch`}
                  />
                  <KpiCard
                    title="Active Catalog"
                    value={productsList.length.toString()}
                    icon={Package}
                    subtitle={`${outOfStockCount} Out of Stock`}
                  />
                  <KpiCard
                    title="Delivered Orders"
                    value={deliveredOrdersCount.toString()}
                    icon={CheckCircle2}
                    change="98.2% fulfillment rate"
                  />
                </div>

                {/* Sales Chart & Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Sales Analytics Canvas Visual */}
                  <div className="lg:col-span-2 bg-[#161616] border border-stone-800 rounded-xl p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-white text-base">Revenue & Sales Performance</h3>
                      <span className="text-xs text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded border border-[#D4AF37]/20">
                        Monthly Analytics
                      </span>
                    </div>

                    {/* Styled Chart Bars */}
                    <div className="h-48 pt-6 flex items-end justify-between gap-2 border-b border-stone-800 pb-2">
                      {[
                        { month: 'Jan', val: 45, rev: '₹1,24,000' },
                        { month: 'Feb', val: 62, rev: '₹1,88,000' },
                        { month: 'Mar', val: 55, rev: '₹1,65,000' },
                        { month: 'Apr', val: 78, rev: '₹2,40,000' },
                        { month: 'May', val: 90, rev: '₹2,95,000' },
                        { month: 'Jun', val: 82, rev: '₹2,70,000' },
                        { month: 'Jul', val: 100, rev: '₹3,45,000' }
                      ].map((item, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                          <div className="w-full bg-stone-800 rounded-t h-32 relative overflow-hidden flex items-end">
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: `${item.val}%` }}
                              transition={{ duration: 0.8, delay: i * 0.1 }}
                              className="w-full bg-gradient-to-t from-[#8C6D31] to-[#D4AF37] group-hover:brightness-125 transition"
                            />
                          </div>
                          <span className="text-[11px] text-stone-400">{item.month}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-stone-400">
                      Peak demand recorded for Raw Silk Couture & Co-ord sets.
                    </p>
                  </div>

                  {/* Stock Alerts & Quick Stats */}
                  <div className="bg-[#161616] border border-stone-800 rounded-xl p-5 space-y-4">
                    <h3 className="font-serif text-white text-base flex items-center justify-between">
                      <span>Inventory Alerts</span>
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                    </h3>

                    <div className="space-y-3">
                      {productsList.filter((p) => p.stock < 5).length === 0 ? (
                        <div className="text-xs text-stone-400 text-center py-6">
                          All products adequately stocked.
                        </div>
                      ) : (
                        productsList
                          .filter((p) => p.stock < 5)
                          .slice(0, 4)
                          .map((prod) => (
                            <div
                              key={prod.id}
                              className="p-3 bg-[#1F1F1F] rounded-lg border border-stone-800 flex items-center justify-between"
                            >
                              <div>
                                <p className="text-xs text-stone-200 font-medium line-clamp-1">
                                  {prod.name}
                                </p>
                                <p className="text-[10px] text-stone-400">SKU: {prod.id}</p>
                              </div>
                              <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
                                {prod.stock} left
                              </span>
                            </div>
                          ))
                      )}
                    </div>

                    <button
                      onClick={() => setActiveTab('inventory')}
                      className="w-full py-2 bg-[#222] hover:bg-[#2a2a2a] text-xs text-stone-300 rounded-lg border border-stone-700 transition"
                    >
                      Manage All Stock →
                    </button>
                  </div>
                </div>

                {/* Recent Orders Overview */}
                <div className="bg-[#161616] border border-stone-800 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-white text-base">Recent Orders</h3>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-xs text-[#D4AF37] hover:underline"
                    >
                      View All Orders →
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#1A1A1A] text-stone-400 uppercase tracking-wider text-[10px]">
                        <tr>
                          <th className="p-3">Order ID</th>
                          <th className="p-3">Date</th>
                          <th className="p-3">Customer</th>
                          <th className="p-3">Amount</th>
                          <th className="p-3">Payment</th>
                          <th className="p-3">Status</th>
                          <th className="p-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-800 text-stone-300">
                        {ordersList.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="p-6 text-center text-stone-500">
                              No orders recorded yet.
                            </td>
                          </tr>
                        ) : (
                          ordersList.slice(0, 5).map((ord) => (
                            <tr key={ord.orderId} className="hover:bg-[#1C1C1C]">
                              <td className="p-3 font-mono text-[#D4AF37] font-semibold">
                                {ord.orderId}
                              </td>
                              <td className="p-3 text-stone-400">{ord.date}</td>
                              <td className="p-3 font-medium text-stone-200">
                                {ord.customer?.fullName}
                              </td>
                              <td className="p-3 font-semibold text-white">
                                ₹{ord.pricing?.grandTotal}
                              </td>
                              <td className="p-3 uppercase text-[10px]">
                                {ord.payment?.method}
                              </td>
                              <td className="p-3">
                                <StatusBadge status={ord.status} />
                              </td>
                              <td className="p-3 text-right space-x-2">
                                <button
                                  onClick={() => {
                                    setSelectedOrder(ord);
                                    setTrackingAWBInput(ord.trackingAWB || '');
                                    setTrackingCourierInput(ord.trackingCourier || '');
                                    setActiveTab('orders');
                                  }}
                                  className="p-1 hover:text-[#D4AF37]"
                                  title="View Order Details"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* PRODUCTS TAB */}
            {activeTab === 'products' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-serif text-white">Product Catalog Management</h2>
                    <p className="text-xs text-stone-400">
                      Add, edit, toggle visibility, and update stock for all luxury items
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setEditingProductId(null);
                      setProductForm({
                        id: `KEE-${Date.now().toString().slice(-4)}`,
                        name: '',
                        brand: 'KEE! Atelier',
                        collection: 'Kurtis',
                        price: 3999,
                        originalPrice: 4999,
                        images: [''],
                        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
                        colors: [{ name: 'Imperial Gold', value: '#D4AF37' }],
                        fabric: '100% Pure Raw Silk',
                        washCare: 'Dry Clean Only',
                        stock: 10,
                        description: '',
                        isNew: true
                      });
                      setShowProductModal(true);
                    }}
                    className="px-4 py-2 bg-[#D4AF37] hover:bg-[#C5A059] text-black font-semibold rounded-lg text-xs transition flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add New Product
                  </button>
                </div>

                {/* Filters & Search */}
                <div className="bg-[#161616] p-4 rounded-xl border border-stone-800 flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-stone-500" />
                    <input
                      type="text"
                      placeholder="Search product by name, SKU, or tag..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-[#222] border border-stone-700 rounded-lg text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="bg-[#222] border border-stone-700 rounded-lg text-xs text-stone-300 px-3 py-2 focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="All">All Collections</option>
                    <option value="Kurtis">Kurtis</option>
                    <option value="Raw Silk Kurtis">Raw Silk Kurtis</option>
                    <option value="Maxi Dresses">Maxi Dresses</option>
                    <option value="Co-ord Sets">Co-ord Sets</option>
                    <option value="Party Wear">Party Wear</option>
                    <option value="Western Wear">Western Wear</option>
                  </select>
                </div>

                {/* Product Cards Table Grid */}
                <div className="bg-[#161616] border border-stone-800 rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#1F1F1F] text-stone-400 uppercase text-[10px] tracking-wider">
                        <tr>
                          <th className="p-3">Product</th>
                          <th className="p-3">Category</th>
                          <th className="p-3">Price</th>
                          <th className="p-3">Stock</th>
                          <th className="p-3">Status</th>
                          <th className="p-3">Badges</th>
                          <th className="p-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-800 text-stone-300">
                        {productsList
                          .filter((p) => {
                            const matchSearch =
                              p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              p.id.toLowerCase().includes(searchQuery.toLowerCase());
                            const matchCat =
                              categoryFilter === 'All' || p.collection === categoryFilter;
                            return matchSearch && matchCat;
                          })
                          .map((prod) => (
                            <tr key={prod.id} className="hover:bg-[#1C1C1C]">
                              <td className="p-3">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={prod.images[0] || PRESET_STOCK_IMAGES[0].url}
                                    alt={prod.name}
                                    className="w-10 h-12 object-cover rounded bg-stone-800 shrink-0"
                                  />
                                  <div>
                                    <p className="font-medium text-stone-100 line-clamp-1">
                                      {prod.name}
                                    </p>
                                    <p className="text-[10px] font-mono text-[#D4AF37]">
                                      SKU: {prod.id}
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="p-3 text-stone-400">{prod.collection}</td>
                              <td className="p-3 font-semibold text-white">
                                ₹{prod.price}
                                {prod.originalPrice && (
                                  <span className="text-[10px] text-stone-500 line-through ml-1">
                                    ₹{prod.originalPrice}
                                  </span>
                                )}
                              </td>
                              <td className="p-3">
                                <span
                                  className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                                    prod.stock === 0
                                      ? 'bg-red-500/20 text-red-400'
                                      : prod.stock < 5
                                      ? 'bg-amber-500/20 text-amber-400'
                                      : 'bg-emerald-500/20 text-emerald-400'
                                  }`}
                                >
                                  {prod.stock} units
                                </span>
                              </td>
                              <td className="p-3">
                                <button
                                  onClick={() => toggleHideProduct(prod)}
                                  className={`px-2 py-0.5 rounded text-[10px] uppercase font-semibold flex items-center gap-1 border ${
                                    prod.isHide
                                      ? 'bg-red-500/10 border-red-500/30 text-red-400'
                                      : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                                  }`}
                                >
                                  {prod.isHide ? (
                                    <>
                                      <EyeOff className="w-3 h-3" /> Hidden
                                    </>
                                  ) : (
                                    <>
                                      <Eye className="w-3 h-3" /> Visible
                                    </>
                                  )}
                                </button>
                              </td>
                              <td className="p-3">
                                <div className="flex gap-1 flex-wrap">
                                  {prod.isNew && (
                                    <span className="text-[9px] bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded">
                                      NEW
                                    </span>
                                  )}
                                  {prod.isBestSeller && (
                                    <span className="text-[9px] bg-[#D4AF37]/20 text-[#D4AF37] px-1.5 py-0.5 rounded">
                                      BESTSELLER
                                    </span>
                                  )}
                                  {prod.soldOut && (
                                    <span className="text-[9px] bg-stone-700 text-stone-300 px-1.5 py-0.5 rounded">
                                      SOLD OUT
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td className="p-3 text-right space-x-1">
                                <button
                                  onClick={() => toggleSoldOutProduct(prod)}
                                  className="p-1.5 text-stone-400 hover:text-amber-400 hover:bg-[#222] rounded transition"
                                  title="Toggle Sold Out"
                                >
                                  <AlertTriangle className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => {
                                    setEditingProductId(prod.id);
                                    setProductForm(prod);
                                    setShowProductModal(true);
                                  }}
                                  className="p-1.5 text-stone-400 hover:text-[#D4AF37] hover:bg-[#222] rounded transition"
                                  title="Edit Product"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => {
                                    if (confirm(`Delete product ${prod.name}?`)) {
                                      onDeleteProduct(prod.id);
                                      window.showToast?.('Product deleted', 'info');
                                    }
                                  }}
                                  className="p-1.5 text-stone-400 hover:text-red-400 hover:bg-[#222] rounded transition"
                                  title="Delete Product"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-serif text-white">Order Dispatch & Tracking</h2>
                    <p className="text-xs text-stone-400">
                      Track customer purchases, update statuses, assign tracking AWBs, and print invoices
                    </p>
                  </div>
                  <button
                    onClick={() => downloadCSV('orders')}
                    className="px-3.5 py-2 bg-[#222] hover:bg-[#2a2a2a] text-stone-200 border border-stone-700 rounded-lg text-xs transition flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    Export Orders CSV
                  </button>
                </div>

                {/* Filter Tabs */}
                <div className="flex gap-2 overflow-x-auto pb-1 border-b border-stone-800">
                  {[
                    'All',
                    'Pending',
                    'Confirmed',
                    'Packed',
                    'Shipped',
                    'Out for Delivery',
                    'Delivered',
                    'Cancelled',
                    'Returned'
                  ].map((st) => (
                    <button
                      key={st}
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1.5 rounded-t-lg text-xs font-medium shrink-0 transition ${
                        statusFilter === st
                          ? 'bg-[#D4AF37] text-black font-semibold'
                          : 'text-stone-400 hover:text-white bg-[#1A1A1A]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                {/* Orders List Table */}
                <div className="bg-[#161616] border border-stone-800 rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#1F1F1F] text-stone-400 uppercase text-[10px] tracking-wider">
                        <tr>
                          <th className="p-3">Order ID & Date</th>
                          <th className="p-3">Customer Info</th>
                          <th className="p-3">Items Summary</th>
                          <th className="p-3">Total & Payment</th>
                          <th className="p-3">Status</th>
                          <th className="p-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-800 text-stone-300">
                        {ordersList
                          .filter((o) => statusFilter === 'All' || o.status === statusFilter)
                          .map((ord) => (
                            <tr key={ord.orderId} className="hover:bg-[#1C1C1C]">
                              <td className="p-3 font-mono">
                                <p className="text-[#D4AF37] font-bold">{ord.orderId}</p>
                                <p className="text-[10px] text-stone-400">{ord.date}</p>
                              </td>
                              <td className="p-3">
                                <p className="font-semibold text-white">{ord.customer?.fullName}</p>
                                <p className="text-[10px] text-stone-400">{ord.customer?.phone}</p>
                                <p className="text-[10px] text-stone-500 line-clamp-1">
                                  {ord.customer?.city}, {ord.customer?.state}
                                </p>
                              </td>
                              <td className="p-3">
                                <p className="text-stone-200">
                                  {ord.items?.length} item(s) (
                                  {ord.items?.[0]?.product?.name || 'Raw Silk Item'})
                                </p>
                              </td>
                              <td className="p-3">
                                <p className="font-bold text-white">₹{ord.pricing?.grandTotal}</p>
                                <p className="text-[10px] text-stone-400 uppercase">
                                  {ord.payment?.method}
                                </p>
                              </td>
                              <td className="p-3">
                                <select
                                  value={ord.status}
                                  onChange={(e) =>
                                    onUpdateOrderStatus(
                                      ord.orderId,
                                      e.target.value as OrderStatus,
                                      ord.trackingAWB,
                                      ord.trackingCourier
                                    )
                                  }
                                  className="bg-[#222] border border-stone-700 text-stone-200 rounded px-2 py-1 text-xs focus:border-[#D4AF37]"
                                >
                                  <option value="Pending">Pending</option>
                                  <option value="Confirmed">Confirmed</option>
                                  <option value="Packed">Packed</option>
                                  <option value="Shipped">Shipped</option>
                                  <option value="Out for Delivery">Out for Delivery</option>
                                  <option value="Delivered">Delivered</option>
                                  <option value="Cancelled">Cancelled</option>
                                  <option value="Returned">Returned</option>
                                </select>
                              </td>
                              <td className="p-3 text-right space-x-1">
                                <button
                                  onClick={() => {
                                    setSelectedOrder(ord);
                                    setTrackingAWBInput(ord.trackingAWB || '');
                                    setTrackingCourierInput(ord.trackingCourier || '');
                                    setShowInvoiceModal(true);
                                  }}
                                  className="px-2 py-1 bg-[#222] hover:bg-[#2a2a2a] text-[#D4AF37] border border-stone-700 rounded text-[11px] transition inline-flex items-center gap-1"
                                >
                                  <Printer className="w-3 h-3" /> Invoice
                                </button>
                                <button
                                  onClick={() => {
                                    setSelectedOrder(ord);
                                    setTrackingAWBInput(ord.trackingAWB || '');
                                    setTrackingCourierInput(ord.trackingCourier || '');
                                    setShowShippingLabelModal(true);
                                  }}
                                  className="px-2 py-1 bg-[#222] hover:bg-[#2a2a2a] text-stone-300 border border-stone-700 rounded text-[11px] transition inline-flex items-center gap-1"
                                >
                                  <Truck className="w-3 h-3" /> Label
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* CUSTOMERS TAB */}
            {activeTab === 'customers' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-serif text-white">Customer Directory</h2>
                    <p className="text-xs text-stone-400">
                      Manage registered VIP clients, contact profiles, and order history
                    </p>
                  </div>
                  <button
                    onClick={() => downloadCSV('customers')}
                    className="px-3 py-2 bg-[#222] border border-stone-700 rounded-lg text-xs text-stone-200 flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" /> Export Customers
                  </button>
                </div>

                <div className="bg-[#161616] border border-stone-800 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#1F1F1F] text-stone-400 uppercase text-[10px]">
                      <tr>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Contact Email</th>
                        <th className="p-3">Phone</th>
                        <th className="p-3">City / State</th>
                        <th className="p-3">Orders</th>
                        <th className="p-3">Total Spent</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-800 text-stone-300">
                      {customersList.map((cust) => (
                        <tr key={cust.id} className="hover:bg-[#1C1C1C]">
                          <td className="p-3 font-semibold text-white">{cust.fullName}</td>
                          <td className="p-3 text-stone-400">{cust.email}</td>
                          <td className="p-3 font-mono">{cust.phone}</td>
                          <td className="p-3 text-stone-400">
                            {cust.city || 'Delhi'}, {cust.state || 'DL'}
                          </td>
                          <td className="p-3">{cust.ordersCount || 1}</td>
                          <td className="p-3 font-bold text-[#D4AF37]">
                            ₹{(cust.totalSpent || 4999).toLocaleString()}
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => setSelectedCustomer(cust)}
                              className="px-2 py-1 bg-[#222] text-[#D4AF37] border border-stone-700 rounded text-[11px]"
                            >
                              View Profile
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* COUPONS TAB */}
            {activeTab === 'coupons' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-serif text-white">Coupons & Discount Codes</h2>
                    <p className="text-xs text-stone-400">
                      Create promotional codes for store discounts and checkout campaigns
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setEditingCouponId(null);
                      setCouponForm({
                        id: `coup-${Date.now()}`,
                        code: 'OFFER20',
                        discountType: 'percentage',
                        discountValue: 20,
                        minOrderValue: 2500,
                        expiryDate: '2026-12-31',
                        usageLimit: 100,
                        usedCount: 0,
                        isActive: true
                      });
                      setShowCouponModal(true);
                    }}
                    className="px-4 py-2 bg-[#D4AF37] text-black font-semibold text-xs rounded-lg flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Create Coupon
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {couponsList.map((coup) => (
                    <div
                      key={coup.id}
                      className="bg-[#161616] border border-stone-800 rounded-xl p-5 space-y-3 relative overflow-hidden"
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-mono text-lg font-bold text-[#D4AF37] tracking-wider px-2.5 py-1 bg-[#D4AF37]/10 rounded border border-[#D4AF37]/30">
                          {coup.code}
                        </span>
                        <span
                          className={`text-[10px] uppercase px-2 py-0.5 rounded font-bold ${
                            coup.isActive
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : 'bg-stone-700 text-stone-400'
                          }`}
                        >
                          {coup.isActive ? 'Active' : 'Disabled'}
                        </span>
                      </div>

                      <div className="text-xs space-y-1 text-stone-300">
                        <p className="font-medium text-white">
                          Discount:{' '}
                          {coup.discountType === 'percentage'
                            ? `${coup.discountValue}% OFF`
                            : `₹${coup.discountValue} FLAT OFF`}
                        </p>
                        <p className="text-stone-400">Min Order: ₹{coup.minOrderValue}</p>
                        <p className="text-stone-400">Expiry: {coup.expiryDate}</p>
                        <p className="text-stone-500 text-[11px]">
                          Used: {coup.usedCount} / {coup.usageLimit} times
                        </p>
                      </div>

                      <div className="flex justify-end gap-2 pt-2 border-t border-stone-800">
                        <button
                          onClick={() => {
                            setEditingCouponId(coup.id);
                            setCouponForm(coup);
                            setShowCouponModal(true);
                          }}
                          className="p-1 text-stone-400 hover:text-[#D4AF37]"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            onUpdateCoupons(couponsList.filter((c) => c.id !== coup.id));
                            window.showToast?.('Coupon deleted', 'info');
                          }}
                          className="p-1 text-stone-400 hover:text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* BANNERS TAB */}
            {activeTab === 'banners' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-serif text-white">Homepage Banners</h2>
                    <p className="text-xs text-stone-400">
                      Manage slider hero banners on the homepage
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setEditingBannerId(null);
                      setBannerForm({
                        id: `banner-${Date.now()}`,
                        title: 'NEW SEASON COUTURE',
                        subtitle: 'Experience royal raw silk elegance',
                        image: '',
                        ctaText: 'Explore Collection',
                        ctaView: 'shop',
                        isActive: true
                      });
                      setShowBannerModal(true);
                    }}
                    className="px-4 py-2 bg-[#D4AF37] text-black font-semibold text-xs rounded-lg flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Add Banner
                  </button>
                </div>

                <div className="space-y-4">
                  {bannersList.map((banner, index) => (
                    <div
                      key={banner.id}
                      className="bg-[#161616] border border-stone-800 rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center"
                    >
                      <img
                        src={banner.image}
                        alt={banner.title}
                        className="w-full md:w-48 h-28 object-cover rounded-lg bg-stone-800"
                      />
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-serif text-white text-base">{banner.title}</h3>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded ${
                              banner.isActive
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : 'bg-stone-800 text-stone-500'
                            }`}
                          >
                            {banner.isActive ? 'Active' : 'Hidden'}
                          </span>
                        </div>
                        <p className="text-xs text-stone-400">{banner.subtitle}</p>
                        <p className="text-[11px] text-[#D4AF37]">
                          Button: "{banner.ctaText}" → {banner.ctaView}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setEditingBannerId(banner.id);
                            setBannerForm(banner);
                            setShowBannerModal(true);
                          }}
                          className="p-2 bg-[#222] hover:bg-[#2a2a2a] text-stone-200 rounded"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            onUpdateBanners(bannersList.filter((b) => b.id !== banner.id));
                            window.showToast?.('Banner removed', 'info');
                          }}
                          className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CATEGORIES TAB */}
            {activeTab === 'categories' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-serif text-white">Categories & Collections</h2>
                    <p className="text-xs text-stone-400">
                      Organize store collections, collection images, and slugs
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setEditingCategoryId(null);
                      setCategoryForm({
                        id: `cat-${Date.now()}`,
                        name: 'New Collection',
                        slug: 'new-collection',
                        image: '',
                        description: 'Custom handcrafted collection'
                      });
                      setShowCategoryModal(true);
                    }}
                    className="px-4 py-2 bg-[#D4AF37] text-black font-semibold text-xs rounded-lg flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Add Category
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {categoriesList.map((cat) => (
                    <div
                      key={cat.id}
                      className="bg-[#161616] border border-stone-800 rounded-xl p-4 flex gap-4 items-center"
                    >
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-20 h-24 object-cover rounded-lg bg-stone-800 shrink-0"
                      />
                      <div className="flex-1">
                        <h3 className="font-serif text-white font-semibold text-base">
                          {cat.name}
                        </h3>
                        <p className="text-[11px] font-mono text-[#D4AF37]">/collections/{cat.slug}</p>
                        <p className="text-xs text-stone-400 mt-1 line-clamp-2">
                          {cat.description}
                        </p>
                      </div>
                      <div className="flex flex-col gap-1">
                        <button
                          onClick={() => {
                            setEditingCategoryId(cat.id);
                            setCategoryForm(cat);
                            setShowCategoryModal(true);
                          }}
                          className="p-1.5 text-stone-400 hover:text-[#D4AF37]"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            onUpdateCategories(categoriesList.filter((c) => c.id !== cat.id));
                            window.showToast?.('Category removed', 'info');
                          }}
                          className="p-1.5 text-stone-400 hover:text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* INVENTORY TAB */}
            {activeTab === 'inventory' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-serif text-white">Inventory Bulk Management</h2>
                    <p className="text-xs text-stone-400">
                      Quick stock level updates and low stock alerts
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      // Apply stock edits
                      Object.entries(stockEdits).forEach(([pId, newQty]) => {
                        const target = productsList.find((p) => p.id === pId);
                        if (target) {
                          const qtyNum = Number(newQty);
                          onUpdateProduct({
                            ...target,
                            stock: qtyNum,
                            soldOut: qtyNum <= 0
                          });
                        }
                      });
                      setStockEdits({});
                      window.showToast?.('Bulk stock levels updated successfully!', 'success');
                    }}
                    className="px-4 py-2 bg-[#D4AF37] text-black font-semibold text-xs rounded-lg flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" /> Save Stock Updates
                  </button>
                </div>

                <div className="bg-[#161616] border border-stone-800 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#1F1F1F] text-stone-400 uppercase text-[10px]">
                      <tr>
                        <th className="p-3">Product Name & SKU</th>
                        <th className="p-3">Collection</th>
                        <th className="p-3">Price</th>
                        <th className="p-3">Current Stock</th>
                        <th className="p-3">Update Quantity</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-800 text-stone-300">
                      {productsList.map((prod) => (
                        <tr key={prod.id} className="hover:bg-[#1C1C1C]">
                          <td className="p-3">
                            <p className="font-semibold text-white">{prod.name}</p>
                            <p className="text-[10px] font-mono text-[#D4AF37]">SKU: {prod.id}</p>
                          </td>
                          <td className="p-3 text-stone-400">{prod.collection}</td>
                          <td className="p-3 font-semibold text-white">₹{prod.price}</td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-0.5 rounded text-xs font-bold ${
                                prod.stock < 5
                                  ? 'bg-amber-500/20 text-amber-400'
                                  : 'bg-emerald-500/20 text-emerald-400'
                              }`}
                            >
                              {prod.stock} left
                            </span>
                          </td>
                          <td className="p-3">
                            <input
                              type="number"
                              min="0"
                              defaultValue={prod.stock}
                              onChange={(e) => {
                                const val = parseInt(e.target.value) || 0;
                                setStockEdits((prev) => ({ ...prev, [prod.id]: val }));
                              }}
                              className="w-24 px-2 py-1 bg-[#222] border border-stone-700 rounded text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* REVIEWS TAB */}
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-serif text-white">Customer Reviews Moderation</h2>
                  <p className="text-xs text-stone-400">
                    Approve, hide, or delete customer reviews submitted on products
                  </p>
                </div>

                <div className="space-y-4">
                  {reviewsList.map((rev) => (
                    <div
                      key={rev.id}
                      className="bg-[#161616] border border-stone-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-white">{rev.author}</span>
                          <span className="text-[#D4AF37] text-xs flex items-center">
                            {'★'.repeat(rev.rating)}
                          </span>
                          <span className="text-[10px] text-stone-500">{rev.date}</span>
                        </div>
                        <p className="text-xs text-stone-300 italic">"{rev.comment}"</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            const updated = reviewsList.map((r) =>
                              r.id === rev.id ? { ...r, status: 'approved' as const } : r
                            );
                            onUpdateReviews(updated);
                            window.showToast?.('Review approved!', 'success');
                          }}
                          className="px-3 py-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded text-xs"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => {
                            onUpdateReviews(reviewsList.filter((r) => r.id !== rev.id));
                            window.showToast?.('Review removed', 'info');
                          }}
                          className="p-1.5 text-stone-400 hover:text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* REPORTS TAB */}
            {activeTab === 'reports' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-serif text-white">Analytics & CSV Reports</h2>
                  <p className="text-xs text-stone-400">Download data logs and sales performance breakdown</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-[#161616] border border-stone-800 rounded-xl p-5 space-y-3 text-center">
                    <ShoppingBag className="w-8 h-8 text-[#D4AF37] mx-auto" />
                    <h3 className="font-serif text-white text-base">Orders & Sales Log</h3>
                    <p className="text-xs text-stone-400">Complete record of all orders and payment stats</p>
                    <button
                      onClick={() => downloadCSV('orders')}
                      className="w-full py-2 bg-[#D4AF37] text-black font-semibold rounded-lg text-xs"
                    >
                      Download Orders CSV
                    </button>
                  </div>

                  <div className="bg-[#161616] border border-stone-800 rounded-xl p-5 space-y-3 text-center">
                    <Package className="w-8 h-8 text-[#D4AF37] mx-auto" />
                    <h3 className="font-serif text-white text-base">Product Inventory Report</h3>
                    <p className="text-xs text-stone-400">SKUs, categories, pricing, and stock count</p>
                    <button
                      onClick={() => downloadCSV('products')}
                      className="w-full py-2 bg-[#D4AF37] text-black font-semibold rounded-lg text-xs"
                    >
                      Download Products CSV
                    </button>
                  </div>

                  <div className="bg-[#161616] border border-stone-800 rounded-xl p-5 space-y-3 text-center">
                    <Users className="w-8 h-8 text-[#D4AF37] mx-auto" />
                    <h3 className="font-serif text-white text-base">Customer Directory</h3>
                    <p className="text-xs text-stone-400">VIP customer contact details and total spend</p>
                    <button
                      onClick={() => downloadCSV('customers')}
                      className="w-full py-2 bg-[#D4AF37] text-black font-semibold rounded-lg text-xs"
                    >
                      Download Customers CSV
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STORE SETTINGS TAB */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-serif text-white">Store Identity & Policies</h2>
                    <p className="text-xs text-stone-400">
                      Configure store contact info, address, WhatsApp helpline, and policy texts
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onUpdateStoreSettings(settingsForm);
                      window.showToast?.('Store settings updated!', 'success');
                    }}
                    className="px-4 py-2 bg-[#D4AF37] text-black font-semibold text-xs rounded-lg flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" /> Save Settings
                  </button>
                </div>

                <div className="bg-[#161616] border border-stone-800 rounded-xl p-6 space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-stone-300 mb-1">Store Name</label>
                      <input
                        type="text"
                        value={settingsForm.storeName}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, storeName: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-stone-300 mb-1">WhatsApp Hotline</label>
                      <input
                        type="text"
                        value={settingsForm.whatsappNumber}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-xs text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-stone-300 mb-1">Contact Email</label>
                      <input
                        type="email"
                        value={settingsForm.contactEmail}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, contactEmail: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-stone-300 mb-1">Instagram URL</label>
                      <input
                        type="text"
                        value={settingsForm.instagramLink}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, instagramLink: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-xs text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-stone-300 mb-1">Atelier Address</label>
                    <textarea
                      rows={2}
                      value={settingsForm.address}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, address: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-xs text-white"
                    />
                  </div>

                  <div className="pt-4 border-t border-stone-800 space-y-4">
                    <h3 className="font-serif text-white text-sm">Policy Documents</h3>
                    <div>
                      <label className="block text-xs text-stone-300 mb-1">Return Policy</label>
                      <textarea
                        rows={2}
                        value={settingsForm.returnPolicy}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, returnPolicy: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-stone-300 mb-1">Privacy Policy</label>
                      <textarea
                        rows={2}
                        value={settingsForm.privacyPolicy}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, privacyPolicy: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-xs text-white"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* PAYMENT SETTINGS TAB */}
            {activeTab === 'payment' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-serif text-white">Payment Gateways & UPI</h2>
                    <p className="text-xs text-stone-400">
                      Enable Razorpay, PhonePe, UPI ID, or Cash on Delivery
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onUpdateStoreSettings(settingsForm);
                      window.showToast?.('Payment configurations updated!', 'success');
                    }}
                    className="px-4 py-2 bg-[#D4AF37] text-black font-semibold text-xs rounded-lg flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" /> Save Gateways
                  </button>
                </div>

                <div className="space-y-4">
                  {/* COD */}
                  <div className="bg-[#161616] border border-stone-800 rounded-xl p-5 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-white text-sm">Cash on Delivery (COD)</h3>
                      <p className="text-xs text-stone-400">Allow customers to pay upon package receipt</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settingsForm.codEnabled}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, codEnabled: e.target.checked })
                      }
                      className="w-5 h-5 accent-[#D4AF37]"
                    />
                  </div>

                  {/* Razorpay */}
                  <div className="bg-[#161616] border border-stone-800 rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-white text-sm">Razorpay Integration</h3>
                      <input
                        type="checkbox"
                        checked={settingsForm.razorpayEnabled}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, razorpayEnabled: e.target.checked })
                        }
                        className="w-5 h-5 accent-[#D4AF37]"
                      />
                    </div>
                    {settingsForm.razorpayEnabled && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">Razorpay Key ID</label>
                          <input
                            type="text"
                            value={settingsForm.razorpayKeyId}
                            onChange={(e) =>
                              setSettingsForm({ ...settingsForm, razorpayKeyId: e.target.value })
                            }
                            className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-xs text-white font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">Razorpay Secret</label>
                          <input
                            type="password"
                            value={settingsForm.razorpayKeySecret}
                            onChange={(e) =>
                              setSettingsForm({ ...settingsForm, razorpayKeySecret: e.target.value })
                            }
                            className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-xs text-white font-mono"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* UPI */}
                  <div className="bg-[#161616] border border-stone-800 rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-white text-sm">Direct UPI ID / QR Code</h3>
                      <input
                        type="checkbox"
                        checked={settingsForm.upiEnabled}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, upiEnabled: e.target.checked })
                        }
                        className="w-5 h-5 accent-[#D4AF37]"
                      />
                    </div>
                    {settingsForm.upiEnabled && (
                      <div>
                        <label className="block text-xs text-stone-300 mb-1 font-mono">Store VPA / UPI ID</label>
                        <input
                          type="text"
                          value={settingsForm.upiId}
                          onChange={(e) =>
                            setSettingsForm({ ...settingsForm, upiId: e.target.value })
                          }
                          className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-xs text-white font-mono"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* SHIPPING SETTINGS TAB */}
            {activeTab === 'shipping' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-serif text-white">Shipping Fees & Thresholds</h2>
                    <p className="text-xs text-stone-400">Set base delivery charges and free shipping limits</p>
                  </div>
                  <button
                    onClick={() => {
                      onUpdateStoreSettings(settingsForm);
                      window.showToast?.('Shipping rates saved!', 'success');
                    }}
                    className="px-4 py-2 bg-[#D4AF37] text-black font-semibold text-xs rounded-lg flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" /> Save Shipping Rates
                  </button>
                </div>

                <div className="bg-[#161616] border border-stone-800 rounded-xl p-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-stone-300 mb-1">Standard Shipping Fee (₹)</label>
                      <input
                        type="number"
                        value={settingsForm.shippingCharges}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            shippingCharges: Number(e.target.value)
                          })
                        }
                        className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-stone-300 mb-1">
                        Free Shipping Limit Threshold (₹)
                      </label>
                      <input
                        type="number"
                        value={settingsForm.freeShippingLimit}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            freeShippingLimit: Number(e.target.value)
                          })
                        }
                        className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-xs text-white"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* NOTIFICATIONS TAB */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-serif text-white">System Alerts & Notifications</h2>
                  <p className="text-xs text-stone-400">Order updates and inventory alerts</p>
                </div>

                <div className="space-y-3">
                  {notificationsList.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-4 rounded-xl border flex items-center justify-between ${
                        notif.read
                          ? 'bg-[#161616] border-stone-800 text-stone-400'
                          : 'bg-[#1F1B12] border-[#D4AF37]/40 text-stone-200'
                      }`}
                    >
                      <div>
                        <p className="font-semibold text-white text-sm">{notif.title}</p>
                        <p className="text-xs">{notif.message}</p>
                        <span className="text-[10px] text-stone-500">{notif.createdAt}</span>
                      </div>
                      {!notif.read && (
                        <button
                          onClick={() => onMarkNotificationRead(notif.id)}
                          className="px-2.5 py-1 bg-[#D4AF37] text-black font-semibold rounded text-xs"
                        >
                          Mark Read
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* MODAL: ADD / EDIT PRODUCT */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#141414] border border-stone-800 w-full max-w-3xl rounded-xl p-6 text-stone-200 space-y-5 my-8 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center border-b border-stone-800 pb-3">
              <h3 className="font-serif text-white text-lg">
                {editingProductId ? 'Edit Product Details' : 'Add New Product'}
              </h3>
              <button
                onClick={() => setShowProductModal(false)}
                className="text-stone-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleProductSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1">Product ID / SKU *</label>
                  <input
                    type="text"
                    required
                    disabled={!!editingProductId}
                    value={productForm.id}
                    onChange={(e) => setProductForm({ ...productForm, id: e.target.value })}
                    placeholder="e.g. KEE-RS09"
                    className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 mb-1">Product Title *</label>
                  <input
                    type="text"
                    required
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    placeholder="Royal Emerald Raw Silk Kurti"
                    className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1">Category / Collection</label>
                  <select
                    value={productForm.collection}
                    onChange={(e) =>
                      setProductForm({ ...productForm, collection: e.target.value as any })
                    }
                    className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white"
                  >
                    <option value="Kurtis">Kurtis</option>
                    <option value="Raw Silk Kurtis">Raw Silk Kurtis</option>
                    <option value="Maxi Dresses">Maxi Dresses</option>
                    <option value="Co-ord Sets">Co-ord Sets</option>
                    <option value="Party Wear">Party Wear</option>
                    <option value="Western Wear">Western Wear</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-300 mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={productForm.price}
                    onChange={(e) =>
                      setProductForm({ ...productForm, price: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 mb-1">Original Price (₹)</label>
                  <input
                    type="number"
                    value={productForm.originalPrice || ''}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        originalPrice: e.target.value ? Number(e.target.value) : undefined
                      })
                    }
                    placeholder="e.g. 5999"
                    className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    value={productForm.stock}
                    onChange={(e) =>
                      setProductForm({ ...productForm, stock: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 mb-1">Fabric Details</label>
                  <input
                    type="text"
                    value={productForm.fabric}
                    onChange={(e) => setProductForm({ ...productForm, fabric: e.target.value })}
                    className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white"
                  />
                </div>
              </div>

              {/* Firebase Storage Multiple Images Upload */}
              <MultipleImageUploader
                label="Product Gallery Images"
                folder="products"
                values={productForm.images || []}
                onChange={(urls) => setProductForm({ ...productForm, images: urls })}
              />

              <div>
                <label className="block text-stone-300 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white"
                />
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-4 pt-2 border-t border-stone-800">
                <label className="flex items-center gap-2 cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={productForm.isNew}
                    onChange={(e) =>
                      setProductForm({ ...productForm, isNew: e.target.checked })
                    }
                    className="accent-[#D4AF37]"
                  />
                  <span>New Arrival Badge</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={productForm.isBestSeller}
                    onChange={(e) =>
                      setProductForm({ ...productForm, isBestSeller: e.target.checked })
                    }
                    className="accent-[#D4AF37]"
                  />
                  <span>Best Seller Badge</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={productForm.isFeatured}
                    onChange={(e) =>
                      setProductForm({ ...productForm, isFeatured: e.target.checked })
                    }
                    className="accent-[#D4AF37]"
                  />
                  <span>Featured on Home</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={productForm.isHide}
                    onChange={(e) =>
                      setProductForm({ ...productForm, isHide: e.target.checked })
                    }
                    className="accent-[#D4AF37]"
                  />
                  <span>Hide Product</span>
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="px-4 py-2 bg-[#222] text-stone-300 rounded text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#D4AF37] text-black font-semibold rounded text-xs"
                >
                  Save Product
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* MODAL: PRINT TAX INVOICE */}
      {showInvoiceModal && selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white text-black w-full max-w-2xl rounded-xl p-8 space-y-6 shadow-2xl relative my-8">
            <div className="flex justify-between items-start border-b border-stone-200 pb-4">
              <div>
                <h1 className="text-2xl font-serif font-bold text-black tracking-wide">
                  KEE! <span className="text-xs font-sans text-stone-500 font-normal">ATELIER TAX INVOICE</span>
                </h1>
                <p className="text-xs text-stone-600">{storeSettings.address}</p>
                <p className="text-xs text-stone-600">GSTIN: 07AAAFK8920C1ZA</p>
              </div>
              <div className="text-right">
                <p className="font-mono font-bold text-sm text-[#8C6D31]">{selectedOrder.orderId}</p>
                <p className="text-xs text-stone-500">{selectedOrder.date}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="bg-stone-50 p-3 rounded">
                <p className="font-bold uppercase text-stone-500 text-[10px]">Billed & Shipped To:</p>
                <p className="font-bold text-sm text-black">{selectedOrder.customer?.fullName}</p>
                <p>{selectedOrder.customer?.address}</p>
                <p>
                  {selectedOrder.customer?.city}, {selectedOrder.customer?.state} -{' '}
                  {selectedOrder.customer?.zipCode}
                </p>
                <p>Phone: {selectedOrder.customer?.phone}</p>
              </div>
              <div className="bg-stone-50 p-3 rounded text-xs space-y-1">
                <p className="font-bold uppercase text-stone-500 text-[10px]">Payment Summary:</p>
                <p>Method: <span className="uppercase font-semibold">{selectedOrder.payment?.method}</span></p>
                <p>Status: <span className="text-emerald-600 font-bold">PAID / VERIFIED</span></p>
                <p>Courier Partner: {selectedOrder.trackingCourier || 'Standard Atelier Logistics'}</p>
                <p>AWB Tracking: {selectedOrder.trackingAWB || 'AWB-PENDING'}</p>
              </div>
            </div>

            {/* Line Items Table */}
            <table className="w-full text-xs text-left border border-stone-200">
              <thead className="bg-stone-100 uppercase text-[10px] text-stone-600">
                <tr>
                  <th className="p-2 border-b">Item Description</th>
                  <th className="p-2 border-b text-center">Qty</th>
                  <th className="p-2 border-b text-right">Price</th>
                  <th className="p-2 border-b text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {selectedOrder.items?.map((item, i) => (
                  <tr key={i}>
                    <td className="p-2">
                      <p className="font-semibold">{item.product?.name}</p>
                      <p className="text-[10px] text-stone-500">
                        Size: {item.selectedSize} | Color: {item.selectedColor?.name}
                      </p>
                    </td>
                    <td className="p-2 text-center">{item.quantity}</td>
                    <td className="p-2 text-right">₹{item.product?.price}</td>
                    <td className="p-2 text-right font-semibold">
                      ₹{item.product?.price * item.quantity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Total Calculation */}
            <div className="flex justify-end text-xs">
              <div className="w-48 space-y-1 text-right">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>₹{selectedOrder.pricing?.subtotal}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Shipping:</span>
                  <span>₹{selectedOrder.pricing?.deliveryCharge}</span>
                </div>
                <div className="flex justify-between font-bold text-sm border-t border-stone-300 pt-1">
                  <span>Grand Total:</span>
                  <span>₹{selectedOrder.pricing?.grandTotal}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-stone-200 pt-4 print:hidden">
              <button
                onClick={() => setShowInvoiceModal(false)}
                className="px-4 py-2 bg-stone-200 text-stone-800 rounded text-xs font-semibold"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2 bg-black text-white font-semibold rounded text-xs flex items-center gap-2 shadow"
              >
                <Printer className="w-4 h-4" /> Print Invoice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: SHIPPING LABEL */}
      {showShippingLabelModal && selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <div className="bg-white text-black w-full max-w-md rounded-xl p-6 space-y-4 border-2 border-black">
            <div className="border-b-2 border-black pb-3 text-center">
              <h2 className="font-serif font-bold text-xl uppercase">KEE! ATELIER DISPATCH</h2>
              <p className="text-[10px] tracking-widest uppercase text-stone-600">
                PREMIUM COUTURE EXPRESS SHIPPING
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="border-b border-dashed border-stone-300 pb-2">
                <p className="text-[10px] uppercase font-bold text-stone-500">To Recipient:</p>
                <p className="text-base font-bold">{selectedOrder.customer?.fullName}</p>
                <p>{selectedOrder.customer?.address}</p>
                <p>
                  {selectedOrder.customer?.city}, {selectedOrder.customer?.state} -{' '}
                  {selectedOrder.customer?.zipCode}
                </p>
                <p className="font-mono font-bold pt-1">Phone: {selectedOrder.customer?.phone}</p>
              </div>

              <div className="border-b border-dashed border-stone-300 pb-2">
                <p className="text-[10px] uppercase font-bold text-stone-500">From Shipper:</p>
                <p className="font-semibold">{storeSettings.storeName}</p>
                <p>{storeSettings.address}</p>
              </div>

              <div className="flex justify-between items-center pt-1 font-mono text-xs">
                <div>
                  <p>Order: {selectedOrder.orderId}</p>
                  <p>Courier: {selectedOrder.trackingCourier || 'Delhivery Express'}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm">AWB: {selectedOrder.trackingAWB || 'DEL-991283'}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-stone-200">
              <button
                onClick={() => setShowShippingLabelModal(false)}
                className="px-4 py-1.5 bg-stone-200 text-black text-xs font-semibold rounded"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-1.5 bg-black text-white text-xs font-semibold rounded flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" /> Print Label
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: COUPON CREATE / EDIT */}
      {showCouponModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-stone-800 w-full max-w-md rounded-xl p-6 text-stone-200 space-y-4">
            <h3 className="font-serif text-white text-lg">
              {editingCouponId ? 'Edit Coupon' : 'Create New Coupon'}
            </h3>
            <form onSubmit={handleCouponSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-300 mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  value={couponForm.code}
                  onChange={(e) =>
                    setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })
                  }
                  placeholder="e.g. KEE20"
                  className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-stone-300 mb-1">Discount Type</label>
                  <select
                    value={couponForm.discountType}
                    onChange={(e) =>
                      setCouponForm({ ...couponForm, discountType: e.target.value as any })
                    }
                    className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="flat">Flat Amount (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-300 mb-1">Discount Value *</label>
                  <input
                    type="number"
                    required
                    value={couponForm.discountValue}
                    onChange={(e) =>
                      setCouponForm({ ...couponForm, discountValue: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-300 mb-1">Min Order Value (₹)</label>
                <input
                  type="number"
                  value={couponForm.minOrderValue}
                  onChange={(e) =>
                    setCouponForm({ ...couponForm, minOrderValue: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCouponModal(false)}
                  className="px-3 py-1.5 bg-[#222] text-stone-300 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#D4AF37] text-black font-semibold rounded"
                >
                  Save Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: BANNER CREATE / EDIT */}
      {showBannerModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-stone-800 w-full max-w-md rounded-xl p-6 text-stone-200 space-y-4">
            <h3 className="font-serif text-white text-lg">
              {editingBannerId ? 'Edit Banner' : 'Add Homepage Banner'}
            </h3>
            <form onSubmit={handleBannerSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-300 mb-1">Banner Title *</label>
                <input
                  type="text"
                  required
                  value={bannerForm.title}
                  onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })}
                  placeholder="THE RAW SILK COUTURE EDITION"
                  className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white"
                />
              </div>

              <div>
                <label className="block text-stone-300 mb-1">Subtitle</label>
                <input
                  type="text"
                  value={bannerForm.subtitle}
                  onChange={(e) => setBannerForm({ ...bannerForm, subtitle: e.target.value })}
                  placeholder="Rich textures and regal drapes"
                  className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white"
                />
              </div>

              <SingleImageUploader
                label="Hero Banner Image"
                folder="hero_banners"
                value={bannerForm.image}
                onChange={(url) => setBannerForm({ ...bannerForm, image: url })}
                required
                aspectRatioHint="Recommended aspect ratio 16:9 or 21:9"
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBannerModal(false)}
                  className="px-3 py-1.5 bg-[#222] text-stone-300 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#D4AF37] text-black font-semibold rounded"
                >
                  Save Banner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CATEGORY CREATE / EDIT */}
      {showCategoryModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-stone-800 w-full max-w-md rounded-xl p-6 text-stone-200 space-y-4">
            <h3 className="font-serif text-white text-lg">
              {editingCategoryId ? 'Edit Category' : 'Add Category'}
            </h3>
            <form onSubmit={handleCategorySubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-300 mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                  placeholder="e.g. Raw Silk Kurtis"
                  className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white"
                />
              </div>

              <SingleImageUploader
                label="Category Cover Image"
                folder="categories"
                value={categoryForm.image}
                onChange={(url) => setCategoryForm({ ...categoryForm, image: url })}
                aspectRatioHint="Square or portrait aspect ratio"
              />

              <div>
                <label className="block text-stone-300 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={categoryForm.description}
                  onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                  className="w-full px-3 py-2 bg-[#222] border border-stone-700 rounded text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCategoryModal(false)}
                  className="px-3 py-1.5 bg-[#222] text-stone-300 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#D4AF37] text-black font-semibold rounded"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// HELPER COMPONENTS
function NavItem({
  icon: Icon,
  label,
  badge,
  badgeColor = 'bg-[#D4AF37]/20 text-[#D4AF37]',
  active,
  onClick
}: {
  icon: any;
  label: string;
  badge?: string | number;
  badgeColor?: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition ${
        active
          ? 'bg-[#222] text-[#D4AF37] border border-[#D4AF37]/30 shadow-sm'
          : 'text-stone-400 hover:text-white hover:bg-[#1A1A1A]'
      }`}
    >
      <Icon className="w-4 h-4 shrink-0" />
      <span className="hidden md:inline flex-1 text-left">{label}</span>
      {badge && (
        <span
          className={`hidden md:inline text-[10px] px-2 py-0.5 rounded-full font-semibold ${badgeColor}`}
        >
          {badge}
        </span>
      )}
    </button>
  );
}

function KpiCard({
  title,
  value,
  icon: Icon,
  subtitle,
  change,
  color = 'border-stone-800'
}: {
  title: string;
  value: string;
  icon: any;
  subtitle?: string;
  change?: string;
  color?: string;
}) {
  return (
    <div className={`bg-[#161616] border ${color} rounded-xl p-5 space-y-2 relative overflow-hidden`}>
      <div className="flex justify-between items-center text-stone-400">
        <span className="text-xs uppercase tracking-wider font-medium">{title}</span>
        <div className="w-8 h-8 rounded-lg bg-[#222] text-[#D4AF37] flex items-center justify-center">
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <p className="text-2xl font-serif font-bold text-white tracking-wide">{value}</p>
      {subtitle && <p className="text-[11px] text-stone-400">{subtitle}</p>}
      {change && (
        <p className="text-[11px] text-emerald-400 flex items-center gap-1 font-semibold">
          <TrendingUp className="w-3 h-3" /> {change}
        </p>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: OrderStatus }) {
  const styles: { [key in OrderStatus]?: string } = {
    Pending: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    Confirmed: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    Packed: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    Shipped: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    'Out for Delivery': 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    Delivered: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    Cancelled: 'bg-red-500/20 text-red-300 border-red-500/30',
    Returned: 'bg-stone-700 text-stone-300 border-stone-600'
  };

  return (
    <span
      className={`px-2.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider border ${
        styles[status] || 'bg-stone-800 text-stone-300'
      }`}
    >
      {status}
    </span>
  );
}
