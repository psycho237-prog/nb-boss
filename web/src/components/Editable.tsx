"use client";

import React from 'react';
import { CMSContent } from '../lib/cms-store';

interface EditableTextProps {
    id: keyof CMSContent;
    content: string;
    isEditMode: boolean;
    onSave: (id: keyof CMSContent, value: string) => void;
    className?: string;
    tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
}

export const EditableText: React.FC<EditableTextProps> = ({
    id,
    content,
    isEditMode,
    onSave,
    className = "",
    tag = "p"
}) => {
    const Tag = tag;

    const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
        if (isEditMode) {
            onSave(id, e.currentTarget.innerHTML);
        }
    };

    return (
        <Tag
            className={`${className} ${isEditMode ? 'outline-dashed outline-1 outline-yellow-500 bg-yellow-500/10 cursor-text' : ''}`}
            contentEditable={isEditMode}
            onBlur={handleBlur}
            dangerouslySetInnerHTML={{ __html: content }}
        />
    );
};

interface EditableImageProps {
    id: keyof CMSContent;
    src: string;
    isEditMode: boolean;
    onSave: (id: keyof CMSContent, value: string) => void;
    className?: string;
    alt?: string;
}

export const EditableImage: React.FC<EditableImageProps> = ({
    id,
    src,
    isEditMode,
    onSave,
    className = "",
    alt = ""
}) => {
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleClick = () => {
        if (isEditMode) {
            fileInputRef.current?.click();
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const base64 = event.target.result as string;
                onSave(id, base64);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className={`relative group ${className} ${isEditMode ? 'cursor-pointer' : ''}`} onClick={handleClick}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} className={`w-full h-full object-cover transition-opacity ${isEditMode ? 'group-hover:opacity-50 outline-dashed outline-2 outline-teal-500' : ''}`} />
            {isEditMode && (
                <>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 pointer-events-none">
                        <span className="text-white text-sm font-semibold bg-black/60 px-3 py-1 rounded">Update Image</span>
                    </div>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*"
                        className="hidden"
                    />
                </>
            )}
        </div>
    );
};
