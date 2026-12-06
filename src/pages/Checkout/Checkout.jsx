import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, UploadCloud, X, FileImage, Loader } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useT } from '../../i18n/useT';
import { fileToBase64 } from '../../firebaseService';
import regions from '../../data/regions.json';
import './Checkout.css';

const PAYMENT_METHODS = [
  { value: 'cash-on-delivery', label: '💵 Cash on Delivery' },
  { value: 'mobile-money',     label: '📱 Mobile Money (Telebirr)' },
  { value: 'bank-transfer',    label: '🏦 Bank Transfer' },
];

const REQUIRES_RECEIPT = ['mobile-money', 'bank-transfer'];

export default function Checkout() {
  const { cart, cartTotal, placeOrder } = useApp();
  const t = useT();
  const [success,   setSuccess]   = useState(false);
  const [trackingNumber, setTrackingNumber] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '', region: '', payment: 'cash-on-delivery', note: '' });
  const [receiptFile,    setReceiptFile]    = useState(null);   // raw File
  const [receiptPreview, setReceiptPreview] = useState(null);   // local preview URL
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef();

  if (cart.length === 0 && !success) {
    return (
      <div className="empty-state section">
        <div className="icon">🛒</div>
        <h3>{t('cart_empty_title')}</h3>
        <Link to="/products" className="btn btn-primary mt-2">{t('cart_shop_now')}</Link>
      </div>
    );
  }

  if (success) {
    return (
      <div className="checkout-success section">
        <div className="success-card card card-body text-center">
          <CheckCircle size={60} color="var(--primary)" />
          <h2>{t('checkout_success_title')}</h2>
          <p>{t('checkout_success_sub')}</p>
          <div className="tracking-number-box">
            <p className="text-sm text-muted">{t('checkout_tracking_label')}</p>
            <div className="tracking-number-display">{trackingNumber}</div>
            <p className="text-sm text-muted">{t('checkout_tracking_save')}</p>
          </div>
          <div className="flex-center gap-2 mt-3">
            <Link to="/track" className="btn btn-primary">{t('checkout_track_btn')}</Link>
            <Link to="/products" className="btn btn-ghost">{t('checkout_continue')}</Link>
          </div>
        </div>
      </div>
    );
  }

  const needsReceipt = REQUIRES_RECEIPT.includes(form.payment);

  const handleFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
      alert('Please upload an image (JPG, PNG) or PDF file.');
      return;
    }
    setReceiptFile(file);
    setReceiptPreview(file.type.startsWith('image/') ? URL.createObjectURL(file) : null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (needsReceipt && !receiptFile) {
      alert('Please upload your payment receipt before placing the order.');
      return;
    }
    setSubmitting(true);
    try {
      let receipt = null;
      if (receiptFile) {
        const dataUrl = await fileToBase64(receiptFile);
        receipt = { name: receiptFile.name, dataUrl };
      }
      const order = await placeOrder({ ...form, receipt });
      setTrackingNumber(order.trackingNumber);
      setSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      alert('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-hero"><div className="container"><h1>{t('checkout_title')}</h1></div></div>
      <div className="container section-sm checkout-layout">
        <form className="checkout-form card card-body" onSubmit={handleSubmit}>
          <h3>{t('checkout_delivery')}</h3>
          <div className="form-row">
            <div className="form-group">
              <label>{t('checkout_name')} *</label>
              <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Abebe Girma" />
            </div>
            <div className="form-group">
              <label>{t('checkout_phone')} *</label>
              <input required value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+251 9XX XXX XXX" />
            </div>
          </div>
          <div className="form-group">
            <label>{t('checkout_address')} *</label>
            <input required value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} placeholder="Kebele, Woreda, Sub-city..." />
          </div>
          <div className="form-group">
            <label>{t('checkout_region')} *</label>
            <select required value={form.region} onChange={e => setForm(f => ({ ...f, region: e.target.value }))}>
              <option value="">{t('checkout_select_region')}</option>
              {regions.map(r => <option key={r.id} value={r.name}>{r.name}</option>)}
            </select>
          </div>

          <h3 className="mt-2">Payment Method</h3>
          <div className="payment-options">
            {PAYMENT_METHODS.map(m => (
              <label key={m.value} className={`payment-option${form.payment === m.value ? ' selected' : ''}`}>
                <input type="radio" name="payment" value={m.value} checked={form.payment === m.value}
                  onChange={e => { setForm(f => ({ ...f, payment: e.target.value })); setReceipt(null); }} />
                {m.label}
              </label>
            ))}
          </div>

          {/* Receipt Upload — shown for Telebirr / Bank Transfer */}
          {needsReceipt && (
            <div className="receipt-section">
              <h3 className="mt-2">Payment Receipt</h3>
              <p className="text-sm text-muted" style={{ marginBottom: '0.75rem' }}>
                Please transfer the total amount and upload your payment receipt below.
              </p>

              {/* Payment details hint */}
              <div className="receipt-hint">
                {form.payment === 'mobile-money' ? (
                  <>
                    <span>📱</span>
                    <div>
                      <p className="font-bold text-sm">Telebirr Account</p>
                      <p className="text-sm text-muted">Send to: <strong>+251 91 234 5678</strong> — Account name: <strong>AgriConnect PLC</strong></p>
                    </div>
                  </>
                ) : (
                  <>
                    <span>🏦</span>
                    <div>
                      <p className="font-bold text-sm">Bank Transfer</p>
                      <p className="text-sm text-muted">Bank: <strong>Commercial Bank of Ethiopia</strong> · Account: <strong>1000 2345 6789</strong></p>
                    </div>
                  </>
                )}
              </div>

              {/* Drop zone */}
              {!receiptFile ? (
                <div
                  className={`receipt-dropzone${dragOver ? ' drag-over' : ''}`}
                  onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current.click()}
                >
                  <UploadCloud size={36} />
                  <p className="font-bold">Drop your receipt here or click to browse</p>
                  <p className="text-sm text-muted">Supports JPG, PNG, PDF — max 5 MB</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,application/pdf"
                    style={{ display: 'none' }}
                    onChange={e => handleFile(e.target.files[0])}
                  />
                </div>
              ) : (
                <div className="receipt-preview">
                  {receiptPreview ? (
                    <img src={receiptPreview} alt="Receipt preview" className="receipt-img-preview" />
                  ) : (
                    <div className="receipt-file-icon"><FileImage size={40} /></div>
                  )}
                  <div className="receipt-preview-info">
                    <p className="font-bold text-sm">{receiptFile.name}</p>
                    <p className="text-sm text-muted">Receipt ready to upload</p>
                    <button type="button" className="btn btn-ghost btn-sm mt-1" onClick={() => { setReceiptFile(null); setReceiptPreview(null); }}>
                      <X size={14} /> Remove
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="form-group mt-2">
            <label>{t('checkout_note')}</label>
            <textarea rows={3} value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))} placeholder={t('checkout_note_placeholder')} />
          </div>

          <button type="submit" className="btn btn-primary btn-lg w-full" style={{ justifyContent: 'center', marginTop: '1rem' }} disabled={submitting}>
            {submitting
              ? <><Loader size={18} className="spin" /> {t('checkout_placing')}</>
              : <>{t('checkout_place_order')} — ETB {cartTotal.toFixed(0)}</>}
          </button>
        </form>

        <div className="checkout-summary card card-body">
          <h3>{t('cart_summary')}</h3>
          {cart.map(item => (
            <div key={item.id} className="checkout-item">
              <img src={item.image} alt={item.name} />
              <div>
                <p className="font-bold" style={{ fontSize: '0.88rem' }}>{item.name}</p>
                <p className="text-sm text-muted">x{item.qty} · ETB {(item.price * item.qty).toFixed(0)}</p>
              </div>
            </div>
          ))}
          <div className="checkout-total">
            <span>Total</span>
            <strong className="text-primary">ETB {cartTotal.toFixed(0)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
