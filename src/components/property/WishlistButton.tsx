'use client';

import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WishlistButtonProps {
    propertyId: string;
    variant?: 'default' | 'outline' | 'ghost';
    size?: 'default' | 'sm' | 'lg' | 'icon';
}

export function WishlistButton({ propertyId, variant = 'outline', size = 'icon' }: WishlistButtonProps) {
    const [isFavorite, setIsFavorite] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);

    // Load wishlist from localStorage on mount
    useEffect(() => {
        const wishlist = getWishlist();
        setIsFavorite(wishlist.includes(propertyId));
    }, [propertyId]);

    const getWishlist = (): string[] => {
        if (typeof window === 'undefined') return [];
        const stored = localStorage.getItem('zien_wishlist');
        return stored ? JSON.parse(stored) : [];
    };

    const saveWishlist = (wishlist: string[]) => {
        if (typeof window === 'undefined') return;
        localStorage.setItem('zien_wishlist', JSON.stringify(wishlist));
    };

    const toggleWishlist = () => {
        const wishlist = getWishlist();
        let newWishlist: string[];

        if (isFavorite) {
            // Remove from wishlist
            newWishlist = wishlist.filter(id => id !== propertyId);
            setIsFavorite(false);
        } else {
            // Add to wishlist
            newWishlist = [...wishlist, propertyId];
            setIsFavorite(true);
            setIsAnimating(true);
            setTimeout(() => setIsAnimating(false), 600);
        }

        saveWishlist(newWishlist);

        // Dispatch custom event for other components to listen to
        window.dispatchEvent(new CustomEvent('wishlistUpdated', {
            detail: { propertyId, isFavorite: !isFavorite }
        }));
    };

    return (
        <Button
            variant={variant}
            size={size}
            onClick={toggleWishlist}
            className={`
                transition-all duration-300
                ${isFavorite
                    ? 'bg-red-50 text-red-500 hover:bg-red-100 border-red-200'
                    : 'hover:bg-red-50 hover:text-red-500'
                }
                ${isAnimating ? 'scale-110' : 'scale-100'}
            `}
        >
            <Heart
                className={`h-4 w-4 transition-all duration-300 ${isFavorite ? 'fill-current' : ''
                    } ${isAnimating ? 'animate-pulse' : ''}`}
            />
            {size !== 'icon' && (
                <span className="ml-2">
                    {isFavorite ? 'บันทึกแล้ว' : 'บันทึก'}
                </span>
            )}
        </Button>
    );
}

// Hook to get wishlist count
export function useWishlistCount() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const updateCount = () => {
            const wishlist = typeof window !== 'undefined'
                ? JSON.parse(localStorage.getItem('zien_wishlist') || '[]')
                : [];
            setCount(wishlist.length);
        };

        updateCount();

        // Listen for wishlist updates
        window.addEventListener('wishlistUpdated', updateCount);
        return () => window.removeEventListener('wishlistUpdated', updateCount);
    }, []);

    return count;
}

// Hook to check if property is in wishlist
export function useIsInWishlist(propertyId: string) {
    const [isInWishlist, setIsInWishlist] = useState(false);

    useEffect(() => {
        const checkWishlist = () => {
            const wishlist = typeof window !== 'undefined'
                ? JSON.parse(localStorage.getItem('zien_wishlist') || '[]')
                : [];
            setIsInWishlist(wishlist.includes(propertyId));
        };

        checkWishlist();

        // Listen for wishlist updates
        const handleUpdate = (e: CustomEvent) => {
            if (e.detail.propertyId === propertyId) {
                setIsInWishlist(e.detail.isFavorite);
            }
        };

        window.addEventListener('wishlistUpdated', handleUpdate as EventListener);
        return () => window.removeEventListener('wishlistUpdated', handleUpdate as EventListener);
    }, [propertyId]);

    return isInWishlist;
}
