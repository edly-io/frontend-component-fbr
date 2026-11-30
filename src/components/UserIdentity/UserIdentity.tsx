import React from 'react';
import { Avatar, Popover } from '@openedx/paragon';
import { DismissibleOverlay } from '../DismissibleOverlay';
import './UserIdentity.scss';
import { RoleTone, UserIdentityProps, UserIdentitySize } from './types';

type AvatarRenderSize = UserIdentitySize | 'hover';

const ROLE_META: Record<string, { tone: RoleTone; code: string }> = {
  'Super Admin': { tone: 'super-admin', code: 'SA' },
  Admin: { tone: 'admin', code: 'AD' },
  'Middle Admin': { tone: 'middle-admin', code: 'MA' },
  'Data Admin': { tone: 'data-admin', code: 'DA' },
  Instructor: { tone: 'instructor', code: 'IN' },
  Trainee: { tone: 'trainee', code: 'TR' },
  'Pending Approval': { tone: 'pending-approval', code: 'PA' },
};

const getBadgeTone = (badge: string): RoleTone => {
  switch (badge) {
    case 'Super Admin':
      return 'super-admin';
    case 'Middle Admin':
      return 'middle-admin';
    case 'Data Admin':
      return 'data-admin';
    case 'Instructor':
      return 'instructor';
    case 'Trainee':
      return 'trainee';
    case 'Admin':
      return 'admin';
    case 'Pending Approval':
      return 'pending-approval';
    default:
      return 'default';
  }
};

const getRoleCode = (badge: string): string => ROLE_META[badge]?.code || badge.slice(0, 2).toUpperCase();

const getAvatarText = (avatarValue?: string, name?: string): string => {
  if (avatarValue) {
    return avatarValue;
  }

  return (name || '?')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0])
    .join('')
    .toUpperCase();
};

const UserIdentity = ({
  name = 'Unnamed user',
  badges = [],
  size = 'default',
  avatarValue = '',
  showAvatar = true,
  enableHoverCard = true,
}: UserIdentityProps) => {
  const popoverId = React.useId();
  const nameId = React.useId();
  const visibleBadges = badges.filter(Boolean);
  const primaryBadge = visibleBadges[0] || '';
  const otherBadges = visibleBadges.slice(1);
  const avatarText = getAvatarText(avatarValue, name);
  const avatarTone = getBadgeTone(primaryBadge);
  const roleCode = primaryBadge ? getRoleCode(primaryBadge) : '';
  const hasImage = String(avatarText).startsWith('http') || String(avatarText).startsWith('/');

  const renderAvatar = (avatarSize: AvatarRenderSize = size) => (
    <div className={`user-identity__avatar-wrap user-identity__avatar-wrap--${avatarSize}`}>
      <div className={`user-identity__avatar-shell user-identity__avatar-shell--${avatarSize} user-identity__avatar-shell--${avatarTone}`}>
        <Avatar
          alt=""
          size="md"
          src={hasImage ? avatarText : undefined}
          className={`user-identity__avatar-media ${!hasImage ? 'user-identity__avatar-media--placeholder' : ''}`}
        />
        {!hasImage && (
          <span className="user-identity__avatar-initials" aria-hidden="true">{avatarText}</span>
        )}
      </div>
      {primaryBadge && (
        <span className={`user-identity__corner-badge user-identity__corner-badge--${avatarTone}`} aria-hidden="true">
          {roleCode}
        </span>
      )}
    </div>
  );

  const identity = (
    <div className={`user-identity user-identity--${size}`}>
      {showAvatar && renderAvatar()}

      <div className="user-identity__content">
        <div className="user-identity__name" id={nameId} title={enableHoverCard ? undefined : name}>{name}</div>
        {primaryBadge && (
          <div className={`user-identity__role-label user-identity__role-label--${avatarTone}`}>
            {primaryBadge}
            {otherBadges.length > 0 && <span className="sr-only">{`, ${otherBadges.join(', ')}`}</span>}
          </div>
        )}
      </div>
    </div>
  );

  if (!enableHoverCard) {
    return identity;
  }

  const hoverCard = (
    <Popover
      id={`user-identity-hover-card-${popoverId}`}
      className="user-identity-hover-card"
      aria-hidden="true"
    >
      <Popover.Content>
        <div className="user-identity-hover-card__body">
          {renderAvatar('hover')}
          <div className="user-identity-hover-card__content">
            <div className="user-identity-hover-card__name">{name}</div>
            {visibleBadges.length > 0 && (
              <div className="user-identity-hover-card__roles">
                {visibleBadges.map(badge => (
                  <span
                    key={badge}
                    className={`user-identity-hover-card__role user-identity-hover-card__role--${getBadgeTone(badge)}`}
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </Popover.Content>
    </Popover>
  );

  return (
    <DismissibleOverlay
      placement="auto"
      delay={{ show: 250, hide: 120 }}
      overlay={hoverCard}
    >
      {/*
        tabIndex is required here (not just decorative) so keyboard users can
        reach this element via Tab: OverlayTrigger's `trigger={['hover', 'focus']}`
        reveals the hover card on focus, so without tabIndex keyboard users
        would have no way to see it at all.
      */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <div className="user-identity__hover-trigger" tabIndex={0} role="group" aria-labelledby={nameId}>
        {identity}
      </div>
    </DismissibleOverlay>
  );
};

export default UserIdentity;
