import { useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  Copy,
  Check,
  ShoppingBag,
  Truck,
  MapPin,
} from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  type CartItem,
} from '../data/gamePopData';

interface OrderBagDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  initialContact?: string;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export function OrderBagDrawer({
  isOpen,
  items,
  initialContact = '',
  onClose,
  onUpdateQty,
  onRemove,
}: OrderBagDrawerProps) {
  const [customerContact, setCustomerContact] = useState('');
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [bahrainArea, setBahrainArea] = useState('');
  const [copied, setCopied] = useState(false);

  const effectiveContact = customerContact || initialContact;

  if (!isOpen) return null;

  const totalBHD = items.reduce((sum, item) => sum + item.priceBHD * item.quantity, 0);
  const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);

  function buildOrderText(): string {
    const lines: string[] = ['Hi Game Pop! I would like to order:'];
    items.forEach((item, idx) => {
      lines.push(
        `\n${idx + 1}. ${item.title} x${item.quantity} (${(item.priceBHD * item.quantity).toFixed(1)} BHD)`
      );
      item.details.forEach((d) => lines.push(`   - ${d}`));
    });
    lines.push(`\nTotal: ${totalBHD.toFixed(1)} BHD`);
    lines.push(`Method: ${fulfillment === 'delivery' ? 'Bahrain Delivery' : 'Pickup in Bahrain'}`);
    if (effectiveContact.trim()) lines.push(`Order Name + WhatsApp: ${effectiveContact.trim()}`);
    if (fulfillment === 'delivery' && bahrainArea.trim()) {
      lines.push(`Area in Bahrain: ${bahrainArea.trim()}`);
    }
    return lines.join('\n');
  }

  async function handleCopyOrder() {
    try {
      await navigator.clipboard.writeText(buildOrderText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  }

  return (
    <div className="drawer-backdrop" role="presentation" onClick={onClose}>
      <aside
        className="bag-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Your Game Pop Order Bag"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          <div className="drawer-title-group">
            <ShoppingBag size={20} color="#e0437f" aria-hidden="true" />
            <h2>Your Order Bag</h2>
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Close bag">
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="empty-bag">
              <p>Your Game Pop bag is empty!</p>
              <span>Add a Ready-Made box (4.9 BHD) or build your own Custom box (5.4 BHD).</span>
              <a href="#customize" className="btn btn-primary btn-sm" onClick={onClose}>
                Build Your Box
              </a>
            </div>
          ) : (
            <>
              {totalQty >= 5 && (
                <div className="bulk-notice">
                  Ordering {totalQty} boxes! Mention if these are party favors or Eid gifts in your
                  DM for coordinated wrapping.
                </div>
              )}

              <ul className="bag-items-list">
                {items.map((item) => (
                  <li key={item.id} className="bag-item-card">
                    <div className="bag-item-top">
                      <div>
                        <span className="bag-item-type">
                          {item.type === 'custom' ? 'Personalized' : 'Ready-Made'}
                        </span>
                        <h3>{item.title}</h3>
                      </div>
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <ul className="bag-item-details">
                      {item.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>

                    <div className="bag-item-bottom">
                      <div className="qty-controls">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <strong className="bag-item-price">
                        {(item.priceBHD * item.quantity).toFixed(1)} BHD
                      </strong>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="checkout-fields">
                <div className="fulfillment-toggle" role="group" aria-label="Order method">
                  <button
                    type="button"
                    className={`fulfill-btn ${fulfillment === 'delivery' ? 'is-selected' : ''}`}
                    onClick={() => setFulfillment('delivery')}
                  >
                    <Truck size={15} aria-hidden="true" />
                    <span>Bahrain Delivery</span>
                  </button>
                  <button
                    type="button"
                    className={`fulfill-btn ${fulfillment === 'pickup' ? 'is-selected' : ''}`}
                    onClick={() => setFulfillment('pickup')}
                  >
                    <MapPin size={15} aria-hidden="true" />
                    <span>Pickup</span>
                  </button>
                </div>

                <label className="field-label">
                  <span>Order Name + WhatsApp No.</span>
                  <input
                    type="text"
                    placeholder="e.g. Noor • +973 3XXX XXXX"
                    value={effectiveContact}
                    onChange={(e) => setCustomerContact(e.target.value)}
                    className="text-input"
                  />
                </label>

                {fulfillment === 'delivery' && (
                  <label className="field-label">
                    <span>Area in Bahrain</span>
                    <input
                      type="text"
                      placeholder="e.g. Riffa, Saar, Muharraq, Manama"
                      value={bahrainArea}
                      onChange={(e) => setBahrainArea(e.target.value)}
                      className="text-input"
                    />
                  </label>
                )}
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div className="total-row">
              <span>Order Total</span>
              <strong>{totalBHD.toFixed(1)} BHD</strong>
            </div>
            <p className="dm-hint">
              Copy your order summary below and paste it into an Instagram DM to{' '}
              <strong>@{INSTAGRAM_HANDLE}</strong> to confirm!
            </p>
            <div className="drawer-cta-stack">
              <button type="button" className="btn btn-secondary" onClick={handleCopyOrder}>
                {copied ? <Check size={17} color="#21867a" /> : <Copy size={17} />}
                <span>{copied ? 'Order Copied!' : '1. Copy Order Summary'}</span>
              </button>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <InstagramIcon size={17} />
                <span>2. DM @{INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
