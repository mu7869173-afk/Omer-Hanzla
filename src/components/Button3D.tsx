import React from 'react';

interface Button3DProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'amber' | 'ruby' | 'emerald' | 'dark';
  className?: string;
  children: React.ReactNode;
}

export const Button3D: React.FC<Button3DProps> = ({
  variant = 'amber',
  className = '',
  children,
  ...props
}) => {
  const variantClass = variant === 'amber' ? '' : `button-${variant}`;

  return (
    <button className={`button ${variantClass} ${className}`} {...props}>
      <span className="button-top">{children}</span>
      <span className="button-bottom"></span>
      <span className="button-base"></span>
    </button>
  );
};

interface Button3DLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'amber' | 'ruby' | 'emerald' | 'dark';
  className?: string;
  children: React.ReactNode;
}

export const Button3DLink: React.FC<Button3DLinkProps> = ({
  variant = 'amber',
  className = '',
  children,
  ...props
}) => {
  const variantClass = variant === 'amber' ? '' : `button-${variant}`;

  return (
    <a className={`button ${variantClass} ${className}`} {...props}>
      <span className="button-top">{children}</span>
      <span className="button-bottom"></span>
      <span className="button-base"></span>
    </a>
  );
};
