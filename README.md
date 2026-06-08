# AdxVenture

React Native business profile screen for AdxVenture UAE, built with a feature-based structure and Yarn.

## Tech Stack

- React Native `0.85.3`
- React `19.2.3`
- TypeScript
- Yarn `4.12.0`
- `react-native-safe-area-context`
- `react-native-svg`
- `react-native-device-info`

## Setup

Install dependencies from the project root:

```sh
yarn install
```

For iOS, install pods after dependency changes:

```sh
cd ios
pod install
```

## Run

Start Metro:

```sh
yarn start
```

Run on Android:

```sh
yarn android
```

Run on iOS:

```sh
yarn ios
```

## Checks

Run TypeScript:

```sh
yarn tsc --noEmit
```

Run lint:

```sh
yarn lint
```

Run tests:

```sh
yarn test --runInBand --watchman=false
```

`--watchman=false` is useful in restricted environments where Watchman cannot write to its state directory.

## Project Structure

```txt
src/
  Assets/
    image1.webp
    image2.webp
    image3.webp
    logo.webp
  features/
    businessProfile/
      assets/
        svgIcons.ts
      components/
      data/
        businessProfile.ts
      hooks/
        useImageSlider.ts
      screens/
        BusinessProfileScreen.tsx
      types/
        businessProfile.ts
    helper/
      Responsive.ts
```

## Feature Notes

- `App.tsx` renders `BusinessProfileScreen`.
- Business copy, services, facilities, payments, FAQs, reviews, and useful information live in `src/features/businessProfile/data/businessProfile.ts`.
- UI is split into focused components under `src/features/businessProfile/components`.
- Slider behavior is isolated in `useImageSlider`.
- All custom icons are stored in `svgIcons.ts` and rendered through `SvgIcon` using `SvgFromXml`.
- Responsive sizing uses the existing `src/features/helper/Responsive.ts` helpers.

## Package Manager

This project is configured for Yarn only:

- `packageManager`: `yarn@4.12.0`
- `.yarnrc.yml`: `nodeLinker: node-modules`
- `yarn.lock` is the source of dependency lock state.
