// Sends the cart as a WhatsApp order message.
import { useCart } from '../../context/CartContext.jsx';
import { orderLink } from '../../lib/whatsapp.js';
import { money } from '../../lib/format.js';
import Button from '../ui/Button.jsx';

export default function WhatsAppCheckout() {
  const { lines, total } = useCart();
  return (
    <div className="border-t border-ash-dark pt-5">
      <p className="text-ash-light">Ordering is unavailable until the catalogue and contact details are confirmed.</p>
    </div>
  );
}
