import { useEffect } from 'react';
import { hotel } from '../data/hotel';

// Har page ka browser tab title aur meta description
export default function useTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${hotel.name}, Lahore` : `${hotel.name} | Heritage Hotel on Davis Road, Lahore`;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
