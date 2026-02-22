"use client";

import { useState, useEffect } from 'react';
import { CMSContent, defaultContent } from './cms-store';

export function useCMS() {
    const [content, setContent] = useState<CMSContent>(defaultContent);
    const [isEditMode, setIsEditMode] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('nb_cms_content');
        if (saved) {
            try {
                setContent(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse CMS content", e);
            }
        }
    }, []);

    const updateContent = (key: keyof CMSContent, value: string | string[]) => {
        const newContent = { ...content, [key]: value };
        setContent(newContent);
        localStorage.setItem('nb_cms_content', JSON.stringify(newContent));
    };

    return { content, isEditMode, setIsEditMode, updateContent };
}
