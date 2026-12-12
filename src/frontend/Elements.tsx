import {
  Button,
  ErrorMessage,
  HelperMessage,
  Label,
  SectionMessage,
  Stack,
  Text,
  Textfield,
} from '@forge/react';
import type { ReactNode } from 'react';
import type { Evaluation } from '../domain/types';
import type { BackendCode } from '../shared/contracts';
import { ist, reasonText } from './model';

export function Field({
  id,
  label,
  value,
  onChange,
  hint,
  error,
  disabled = false,
  type = 'text',
  required = true,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (s: string) => void;
  hint?: string;
  error?: string;
  disabled?: boolean;
  type?: 'text' | 'number';
  required?: boolean;
}) {
  return (
    <Stack space="space.050">
      <Label id={`${id}-label`} labelFor={id}>
        {label}
        {required ? ' *' : ''}
        {error ? ` — ${error}` : ''}
      </Label>
      <Textfield
        id={id}
        name={id}
        value={value}
        type={type}
        isRequired={required}
        isDisabled={disabled}
        isInvalid={!!error}
        aria-invalid={!!error}
        aria-labelledby={`${id}-label`}
        onChange={(e) => onChange(e.target.value)}
      />
      {error ? (
        <ErrorMessage>
          {label}: {error}
        </ErrorMessage>
      ) : hint ? (
        <HelperMessage>{hint}</HelperMessage>
      ) : null}
    </Stack>
  );
}
export function Notice({
  title,
  children,
  warning = false,
}: {
  title: string;
  children: ReactNode;
  warning?: boolean;
}) {
  return (
    <SectionMessage title={title} appearance={warning ? 'warning' : 'information'}>
      <Text>{children}</Text>
    </SectionMessage>
  );
}
export function Problems({
  reasons,
  retryAfterMs,
}: {
  reasons: readonly BackendCode[];
  retryAfterMs?: number;
}) {
  return (
    <Stack space="space.100">
      {reasons.map((r) => (
        <Notice key={r} title={r} warning>
          {reasonText[r]}
        </Notice>
      ))}
      {retryAfterMs !== undefined && (
        <Text>Retry after at least {Math.ceil(retryAfterMs / 1000)} seconds.</Text>
      )}
    </Stack>
  );
}
export function Instant({ label, value }: { label: string; value: string }) {
  return (
    <Stack space="space.0">
      <Text>
        {label} · {ist(value)}
      </Text>
      <Text size="small">UTC: {value}</Text>
    </Stack>
  );
}
export function EvaluationView({
  value,
  preview = false,
}: {
  value: Evaluation;
  preview?: boolean;
}) {
  return (
    <Stack space="space.100">
      <Notice
        title={
          preview
            ? value.eligible
              ? 'Preview fits — confirmation still required'
              : value.reasons.includes('SOURCE_CHANGED')
                ? 'Review required before allocation'
                : 'Preview does not fit'
            : value.eligible
              ? 'New 1-unit lot eligible as observed'
              : 'New allocation unavailable'
        }
        warning={!value.eligible}
      >
        {preview
          ? 'A preview reserves no units. Confirmation rechecks server time, permissions, source and capacity.'
          : 'Current eligibility is separate from historical receipt success.'}
      </Notice>
      {value.quantity && (
        <>
          <Text>
            Limit {value.quantity.limit} units · Allocated {value.quantity.allocated} units ·
            Remaining {value.quantity.remaining} units
          </Text>
          {preview && (
            <Text>
              {value.quantity.requested} units requested ·{' '}
              {value.quantity.shortfall > 0
                ? `short by ${value.quantity.shortfall} units`
                : 'within the quantity limit'}
            </Text>
          )}
          {value.quantity.remaining === 0 && <Text>No unallocated units remain.</Text>}
        </>
      )}
      <Problems reasons={value.reasons} />
      {value.observedAtUtc && <Instant label="Source observed" value={value.observedAtUtc} />}
    </Stack>
  );
}
export function Action({
  children,
  onClick,
  disabled = false,
  primary = false,
}: {
  children: ReactNode;
  onClick: () => void | Promise<void>;
  disabled?: boolean;
  primary?: boolean;
}) {
  return (
    <Button
      type="button"
      appearance={primary ? 'primary' : 'default'}
      isDisabled={disabled}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}
