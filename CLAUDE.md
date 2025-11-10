# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an Angular 20 application for booking travel ("voyage" in French). It's a single-page form application that allows users to enter identity information and book one-way or round-trip flights between French cities.

## Development Commands

**Package Manager**: This project uses `pnpm` (configured in angular.json).

```bash
# Install dependencies
pnpm install

# Development server (runs on http://localhost:4200)
ng serve

# Production build
ng build

# Development build with file watching
ng build --watch --configuration development

# Run all tests
ng test

# Run tests for a specific file
ng test --include='**/specific-file.spec.ts'
```

## Architecture

### Form Structure

The application is built around a nested reactive form architecture with three main form groups:

1. **identity**: User personal information (firstName, lastName, email, phone)
2. **voyage**: Travel type selection (oneway/roundtrip)
3. **infoVol**: Flight information (cities and dates)

The form uses **typed FormGroups** with TypeScript interfaces (Identity, Voyage, InfoVol) for type safety.

### Dynamic Form Behavior

The form implements conditional logic using Angular signals and effects:

- **Travel Type Switching**: When `travelType` changes between "oneway" and "roundtrip", the `dateOfEnd` control is dynamically enabled/disabled
- **Signal-based Reactivity**: Uses `toSignal()` to convert form value changes to signals, consumed in an `effect()` for reactive updates
- The effect in the constructor (app.ts:102-119) manages the dateOfEnd control's validators and state

### Custom Validators

All validators are **pure functions** of type `ValidatorFn` and follow a consistent pattern:

**Location**: `src/app/core/validators/`

**Control-level validators** (applied to individual FormControls):
- `phoneValidator` (voyage/phone.validator.ts): Validates French phone numbers (formats: 0X XX XX XX XX or +33 X XX XX XX XX)
- `minDateValidator` (date/min-date.validator.ts): Ensures date is not in the past (today or future only)

**FormGroup-level validators** (applied to entire FormGroup):
- `afterDateValidator` (date/after-date.validator.ts): Validates that `dateOfEnd` is at least 1 day after `dateOfStart`

**Pattern for new validators**:
```typescript
export const myValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  // Return null if valid, or { errorKey: true } if invalid
}
```

### Error Display System

Error messages are centralized in the `FormErrorComponent`:

- **Component**: `src/app/form-error/form-error.ts`
- **Template**: `src/app/form-error/form-error.html`
- **Usage**: `<app-form-error [control]="formControl" />`

The component maps validation error keys to French error messages. When adding new validators:
1. Add the validator function in `src/app/core/validators/`
2. Add the corresponding error message mapping in `FormErrorComponent.getErrorMessages()` (form-error.ts:12-57)

Error messages are displayed with a fade-in animation (`animate-fade-in` class) and only show when the control is invalid and has been touched or dirtied.

### Styling

**Framework**: Tailwind CSS 4.x with DaisyUI component library

**Configuration**:
- PostCSS config: `.postcssrc.json` (uses @tailwindcss/postcss plugin)
- Theme customization: `src/styles.css` using Tailwind 4's `@theme` directive
- DaisyUI theme: Custom "light" theme with specific color palette defined in styles.css:20-53

**Form styling patterns**:
- Input validation states use Angular's `.ng-touched`, `.ng-invalid`, `.ng-valid` classes combined with Tailwind utilities
- Example: `[&.ng-touched.ng-invalid]:border-error [&.ng-touched.ng-valid]:border-success`
- DaisyUI classes: `input`, `select`, `btn`, `form-control`, `label`

### TypeScript Configuration

The project uses **strict TypeScript** settings:
- All strict flags enabled (tsconfig.json)
- `noImplicitReturns`, `noFallthroughCasesInSwitch`, `noPropertyAccessFromIndexSignature`
- Angular strict templates enabled (`strictTemplates: true`)

## Testing

**Framework**: Jasmine with Karma

The test configuration is in `tsconfig.spec.json`. Test files use the `*.spec.ts` pattern.

## Component Selector Prefix

All components use the `app-` prefix (configured in angular.json:14).