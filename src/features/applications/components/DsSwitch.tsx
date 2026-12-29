import React from 'react';

export interface DsSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

export const DsSwitch: React.FC<DsSwitchProps> = ({ checked, onChange, label, disabled }) => (
  <label className={`ds-switch${disabled ? ' is-disabled' : ''}`}>
    <input
      type="checkbox"
      checked={checked}
      disabled={disabled}
      onChange={(event) => onChange(event.target.checked)}
    />
    <span className="ds-switch__track">
      <span className="ds-switch__thumb" />
    </span>
    {label ? <span className="ds-switch__label">{label}</span> : null}
  </label>
);
