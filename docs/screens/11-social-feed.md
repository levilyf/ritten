# 11 — Social Feed

**Reference position:** Row 3, column 1.  
**Route contract:** `/social`.  
**Tab:** Social (selected).  
**Purpose:** A purchase-first feed of user-authored purchase posts that friends explicitly share with the viewer. This is not a transaction feed and must never mirror private transactions automatically.

## Visual composition

- Black canvas.
- Compact top row with lowercase `scout.` at left and circular plus/create icon at right.
- Post card starts with avatar, display name, username and relative timestamp; overflow menu at far right.
- Caption below identity: reference copy `Finally got the headphones I've wanted.`
- Large wide product image showing black headphones, rounded corners, spanning almost the full content width.
- Below media, a quiet metadata line such as `Shopping · Purchase shared by Rohan` and amount aligned right (reference ₹8,999).
- Bottom action row: heart/reaction count, comment count, bookmark/save icon.
- Five-tab navigation with Social active.

The screenshot's post and image are a visual fixture. Do not ship fabricated real-user content in production. If the exact source image is not in the asset library, use a clearly documented temporary synthetic asset and track replacement.

## Controls and behavior

| Element | Interaction | Required result |
|---|---|---|
| Create (+) | Tap | Open post composer. Composer must require explicit audience and field selection before publish. The initial post type is a purchase post. |
| Avatar/name/username | Tap | Open author's profile, subject to profile visibility and block rules. |
| Overflow menu | Tap | Show actions allowed for viewer/author: hide, report, block, edit/delete own post. Do not show author-only actions to viewers. |
| Post media | Tap | Open media viewer/post detail; preserve image aspect ratio and allow back. |
| Reaction heart | Tap | Like/unlike once; update count from backend/local optimistic state only with rollback on failure. |
| Comment icon/count | Tap | Open post detail/comments. |
| Bookmark icon | Tap | Save/unsave post only if bookmarking is approved and implemented; otherwise omit rather than render inert. |
| Shared metadata/amount | Tap | Open only the explicitly shared post detail, never a private transaction record. |
| Bottom tabs | Tap | Navigate root tabs. |

## Post privacy contract

- No transaction is automatically converted into a post.
- Transaction confirmation and post publication are separate, explicit actions.
- Composer must let author select exact fields (e.g. caption, image, category, amount) and exact audience.
- Preview must show exactly what recipients will see before publishing.
- Default audience is private/no publication until selected. Do not preselect a broad audience. Mutual friendship alone does not make a post visible.
- Do not include balances, account identifiers, full transaction histories, raw SMS/notification text, hidden metadata or location unless separately approved and explicitly selected.
- If amount is displayed, it must be the exact amount the author selected to share. Never infer it from a linked transaction without preview.
- Friendship alone does not make private posts or financial fields visible.
- Revocation and deletion behavior must follow backend policy; explain that already-seen/copied content cannot necessarily be recalled.

## Feed behavior and data

- Show purchase posts only in the initial Social feed. Do not mix in automatically detected transactions, budgets, account activity, savings metrics, or generic finance events.\n- Only include posts whose author explicitly selected the current viewer or an audience containing them.\n- Sort newest-first.
- Each post is authorized server-side for the current viewer.
- Hide/block/report state is enforced on feed fetch, not merely hidden client-side.
- Media loads with placeholder/skeleton and graceful failure.
- Counts reflect actual server state; optimistic UI must roll back on failure.
- Do not invent a post if feed is empty.
- Do not expose a private transaction merchant/amount by using it as a fallback caption.

## States

- Loading feed.
- Populated feed.
- Empty feed with clear next action (find people by username, send/accept friend requests, or create a purchase post only when supported).
- Media loading/failure.
- Like/comment mutation pending.
- Offline cached feed with stale indicator where meaningful.
- Report/hide/block confirmation and result.
- Error with retry.
- Signed-out/session-expired: immediately clear feed.

## Navigation and scroll

- Feed scrolls vertically; tab bar remains fixed.
- Returning from post detail/profile restores feed scroll offset.
- New post flow uses composer → audience/field selection → preview → publish. Publish only after final explicit confirmation.
- Do not make post image itself an automatic share action.

## Accessibility

- Avatar, author, timestamp and caption have semantic grouping.
- Image alt text describes content supplied by author or safe fallback.
- Reaction controls announce liked state and count.
- Overflow menu has contextual label.
- Financial metadata is spoken with explicit shared context, not just amount.

## Acceptance checklist

- [ ] Header, create action, identity row, caption, media, metadata, action row and tab bar match.
- [ ] Image asset is correct or temporary asset is tracked.
- [ ] Like/comment/create/profile/overflow controls are real.
- [ ] Every post and field is audience-authorized.
- [ ] No automatic transaction publishing or hidden financial disclosure.
- [ ] Empty/error/offline/media states verified.
