<div
  class="export-wrapper"
  style="
    width: 1440px;
    min-height: 812px;
    position: relative;
    font-family: var(--font-family-body);
    background-color: var(--background);
  "
>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@100;200;300;400;500;600;700;800;900&family=Geist:wght@100;200;300;400;500;600;700;800;900&family=IBM+Plex+Mono:wght@100;200;300;400;500;600;700&family=IBM+Plex+Sans:wght@100;200;300;400;500;600;700&family=Inter:wght@100;200;300;400;500;600;700;800;900&family=Nunito:wght@200;300;400;500;600;700;800;900&family=PT+Serif:wght@400;700&family=Roboto+Slab:wght@100;200;300;400;500;600;700;800;900&family=Roboto:wght@100;300;400;500;700;900&family=Shantell+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
    rel="stylesheet"
  />
  <html>
    <head>
      <style>
        /*! tailwindcss v4.3.0 | MIT License | https://tailwindcss.com */
        @layer properties;
        @layer theme, base, components, utilities;
        @layer theme {
          :root,
          :root {
            --font-sans:
              ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji",
              "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
            --font-mono:
              ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
              "Liberation Mono", "Courier New", monospace;
            --spacing: 0.25rem;
            --text-xs: 11px;
            --text-xs--line-height: calc(1 / 0.75);
            --text-sm: 13px;
            --text-sm--line-height: calc(1.25 / 0.875);
            --text-base: 15px;
            --text-base--line-height: calc(1.5 / 1);
            --text-lg: 17px;
            --text-lg--line-height: calc(1.75 / 1.125);
            --text-xl: 20px;
            --text-xl--line-height: calc(1.75 / 1.25);
            --text-2xl: 24px;
            --text-2xl--line-height: calc(2 / 1.5);
            --text-3xl: 30px;
            --text-3xl--line-height: calc(2.25 / 1.875);
            --tracking-wider: 0.05em;
            --tracking-widest: 0.1em;
            --leading-tight: 1.25;
            --leading-snug: 1.375;
            --leading-relaxed: 1.625;
            --radius-sm: 8px;
            --radius-lg: 16px;
            --radius-xl: 24px;
            --radius-2xl: 1rem;
            --animate-pulse: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
            --default-font-family: var(--font-sans);
            --default-mono-font-family: var(--font-mono);
            --radius: var(--radius-sm);
            --color-background: #fef9f2;
            --color-foreground: #1e1b18;
            --color-border: #ede8df;
            --color-input: #f5f0e8;
            --color-primary: #2e7eea;
            --color-primary-foreground: #ffffff;
            --color-secondary: #fff4d6;
            --color-secondary-foreground: #b45309;
            --color-muted: #f0ebe0;
            --color-muted-foreground: #9c9484;
            --color-amber: #f59e0b;
            --color-amber-light: #fef3c7;
            --color-amber-foreground: #92400e;
            --color-blue-soft: #dbeafe;
            --color-blue-mid: #3b82f6;
            --color-green: #22c55e;
            --color-green-soft: #dcfce7;
            --color-green-foreground: #166534;
            --color-red-soft: #fee2e2;
            --color-red: #ef4444;
            --color-red-foreground: #991b1b;
            --color-card: #ffffff;
            --color-sidebar: #ffffff;
            --color-sidebar-active: #eff6ff;
            --color-sidebar-foreground: #5a5248;
            --font-body: DM Sans;
            --font-headings: DM Sans;
          }
        }
        @layer base {
          *,
          ::after,
          ::before,
          ::backdrop,
          ::file-selector-button {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            border: 0 solid;
          }
          html,
          :root {
            line-height: 1.5;
            -webkit-text-size-adjust: 100%;
            tab-size: 4;
            font-family: var(
              --default-font-family,
              ui-sans-serif,
              system-ui,
              sans-serif,
              "Apple Color Emoji",
              "Segoe UI Emoji",
              "Segoe UI Symbol",
              "Noto Color Emoji"
            );
            font-feature-settings: var(--default-font-feature-settings, normal);
            font-variation-settings: var(
              --default-font-variation-settings,
              normal
            );
            -webkit-tap-highlight-color: transparent;
          }
          hr {
            height: 0;
            color: inherit;
            border-top-width: 1px;
          }
          abbr:where([title]) {
            -webkit-text-decoration: underline dotted;
            text-decoration: underline dotted;
          }
          h1,
          h2,
          h3,
          h4,
          h5,
          h6 {
            font-size: inherit;
            font-weight: inherit;
          }
          a {
            color: inherit;
            -webkit-text-decoration: inherit;
            text-decoration: inherit;
          }
          b,
          strong {
            font-weight: bolder;
          }
          code,
          kbd,
          samp,
          pre {
            font-family: var(
              --default-mono-font-family,
              ui-monospace,
              SFMono-Regular,
              Menlo,
              Monaco,
              Consolas,
              "Liberation Mono",
              "Courier New",
              monospace
            );
            font-feature-settings: var(
              --default-mono-font-feature-settings,
              normal
            );
            font-variation-settings: var(
              --default-mono-font-variation-settings,
              normal
            );
            font-size: 1em;
          }
          small {
            font-size: 80%;
          }
          sub,
          sup {
            font-size: 75%;
            line-height: 0;
            position: relative;
            vertical-align: baseline;
          }
          sub {
            bottom: -0.25em;
          }
          sup {
            top: -0.5em;
          }
          table {
            text-indent: 0;
            border-color: inherit;
            border-collapse: collapse;
          }
          :-moz-focusring {
            outline: auto;
          }
          progress {
            vertical-align: baseline;
          }
          summary {
            display: list-item;
          }
          ol,
          ul,
          menu {
            list-style: none;
          }
          img,
          svg,
          video,
          canvas,
          audio,
          iframe,
          embed,
          object {
            display: block;
            vertical-align: middle;
          }
          img,
          video {
            max-width: 100%;
            height: auto;
          }
          button,
          input,
          select,
          optgroup,
          textarea,
          ::file-selector-button {
            font: inherit;
            font-feature-settings: inherit;
            font-variation-settings: inherit;
            letter-spacing: inherit;
            color: inherit;
            border-radius: 0;
            background-color: transparent;
            opacity: 1;
          }
          :where(select:is([multiple], [size])) optgroup {
            font-weight: bolder;
          }
          :where(select:is([multiple], [size])) optgroup option {
            padding-inline-start: 20px;
          }
          ::file-selector-button {
            margin-inline-end: 4px;
          }
          ::placeholder {
            opacity: 1;
          }
          @supports (not (-webkit-appearance: -apple-pay-button)) or
            (contain-intrinsic-size: 1px) {
            ::placeholder {
              color: currentcolor;
              @supports (color: color-mix(in lab, red, red)) {
                color: color-mix(in oklab, currentcolor 50%, transparent);
              }
            }
          }
          textarea {
            resize: vertical;
          }
          ::-webkit-search-decoration {
            -webkit-appearance: none;
          }
          ::-webkit-date-and-time-value {
            min-height: 1lh;
            text-align: inherit;
          }
          ::-webkit-datetime-edit {
            display: inline-flex;
          }
          ::-webkit-datetime-edit-fields-wrapper {
            padding: 0;
          }
          ::-webkit-datetime-edit,
          ::-webkit-datetime-edit-year-field,
          ::-webkit-datetime-edit-month-field,
          ::-webkit-datetime-edit-day-field,
          ::-webkit-datetime-edit-hour-field,
          ::-webkit-datetime-edit-minute-field,
          ::-webkit-datetime-edit-second-field,
          ::-webkit-datetime-edit-millisecond-field,
          ::-webkit-datetime-edit-meridiem-field {
            padding-block: 0;
          }
          ::-webkit-calendar-picker-indicator {
            line-height: 1;
          }
          :-moz-ui-invalid {
            box-shadow: none;
          }
          button,
          input:where([type="button"], [type="reset"], [type="submit"]),
          ::file-selector-button {
            appearance: button;
          }
          ::-webkit-inner-spin-button,
          ::-webkit-outer-spin-button {
            height: auto;
          }
          [hidden]:where(:not([hidden="until-found"])) {
            display: none !important;
          }
        }
        @layer utilities {
          .absolute {
            position: absolute;
          }
          .relative {
            position: relative;
          }
          .inset-0 {
            inset: calc(var(--spacing) * 0);
          }
          .top-2 {
            top: calc(var(--spacing) * 2);
          }
          .top-3 {
            top: calc(var(--spacing) * 3);
          }
          .right-2 {
            right: calc(var(--spacing) * 2);
          }
          .right-3 {
            right: calc(var(--spacing) * 3);
          }
          .left-3 {
            left: calc(var(--spacing) * 3);
          }
          .z-10 {
            z-index: 10;
          }
          .col-span-1 {
            grid-column: span 1 / span 1;
          }
          .col-span-2 {
            grid-column: span 2 / span 2;
          }
          .mx-1 {
            margin-inline: calc(var(--spacing) * 1);
          }
          .mt-0\.5 {
            margin-top: calc(var(--spacing) * 0.5);
          }
          .mt-1 {
            margin-top: calc(var(--spacing) * 1);
          }
          .mt-1\.5 {
            margin-top: calc(var(--spacing) * 1.5);
          }
          .mt-2 {
            margin-top: calc(var(--spacing) * 2);
          }
          .mt-3 {
            margin-top: calc(var(--spacing) * 3);
          }
          .mt-6 {
            margin-top: calc(var(--spacing) * 6);
          }
          .mt-10 {
            margin-top: calc(var(--spacing) * 10);
          }
          .mb-0\.5 {
            margin-bottom: calc(var(--spacing) * 0.5);
          }
          .mb-1 {
            margin-bottom: calc(var(--spacing) * 1);
          }
          .mb-1\.5 {
            margin-bottom: calc(var(--spacing) * 1.5);
          }
          .mb-3 {
            margin-bottom: calc(var(--spacing) * 3);
          }
          .mb-4 {
            margin-bottom: calc(var(--spacing) * 4);
          }
          .mb-5 {
            margin-bottom: calc(var(--spacing) * 5);
          }
          .mb-8 {
            margin-bottom: calc(var(--spacing) * 8);
          }
          .ml-1 {
            margin-left: calc(var(--spacing) * 1);
          }
          .ml-auto {
            margin-left: auto;
          }
          .flex {
            display: flex;
          }
          .grid {
            display: grid;
          }
          .inline-block {
            display: inline-block;
          }
          .h-1\.5 {
            height: calc(var(--spacing) * 1.5);
          }
          .h-2 {
            height: calc(var(--spacing) * 2);
          }
          .h-2\.5 {
            height: calc(var(--spacing) * 2.5);
          }
          .h-3 {
            height: calc(var(--spacing) * 3);
          }
          .h-4 {
            height: calc(var(--spacing) * 4);
          }
          .h-5 {
            height: calc(var(--spacing) * 5);
          }
          .h-7 {
            height: calc(var(--spacing) * 7);
          }
          .h-8 {
            height: calc(var(--spacing) * 8);
          }
          .h-9 {
            height: calc(var(--spacing) * 9);
          }
          .h-10 {
            height: calc(var(--spacing) * 10);
          }
          .h-12 {
            height: calc(var(--spacing) * 12);
          }
          .h-full {
            height: 100%;
          }
          .h-px {
            height: 1px;
          }
          .w-1\.5 {
            width: calc(var(--spacing) * 1.5);
          }
          .w-2 {
            width: calc(var(--spacing) * 2);
          }
          .w-2\.5 {
            width: calc(var(--spacing) * 2.5);
          }
          .w-4 {
            width: calc(var(--spacing) * 4);
          }
          .w-7 {
            width: calc(var(--spacing) * 7);
          }
          .w-8 {
            width: calc(var(--spacing) * 8);
          }
          .w-9 {
            width: calc(var(--spacing) * 9);
          }
          .w-10 {
            width: calc(var(--spacing) * 10);
          }
          .w-12 {
            width: calc(var(--spacing) * 12);
          }
          .w-fit {
            width: fit-content;
          }
          .w-full {
            width: 100%;
          }
          .w-px {
            width: 1px;
          }
          .min-w-0 {
            min-width: calc(var(--spacing) * 0);
          }
          .flex-1 {
            flex: 1;
          }
          .shrink-0 {
            flex-shrink: 0;
          }
          .animate-pulse {
            animation: var(--animate-pulse);
          }
          .grid-cols-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .grid-cols-3 {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .grid-cols-4 {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
          .grid-cols-6 {
            grid-template-columns: repeat(6, minmax(0, 1fr));
          }
          .flex-col {
            flex-direction: column;
          }
          .items-center {
            align-items: center;
          }
          .items-start {
            align-items: flex-start;
          }
          .justify-between {
            justify-content: space-between;
          }
          .justify-center {
            justify-content: center;
          }
          .gap-0 {
            gap: calc(var(--spacing) * 0);
          }
          .gap-0\.5 {
            gap: calc(var(--spacing) * 0.5);
          }
          .gap-1 {
            gap: calc(var(--spacing) * 1);
          }
          .gap-1\.5 {
            gap: calc(var(--spacing) * 1.5);
          }
          .gap-2 {
            gap: calc(var(--spacing) * 2);
          }
          .gap-2\.5 {
            gap: calc(var(--spacing) * 2.5);
          }
          .gap-3 {
            gap: calc(var(--spacing) * 3);
          }
          .gap-4 {
            gap: calc(var(--spacing) * 4);
          }
          .gap-5 {
            gap: calc(var(--spacing) * 5);
          }
          .gap-6 {
            gap: calc(var(--spacing) * 6);
          }
          .gap-8 {
            gap: calc(var(--spacing) * 8);
          }
          .truncate {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          .overflow-hidden {
            overflow: hidden;
          }
          .rounded {
            border-radius: var(--radius);
          }
          .rounded-2xl {
            border-radius: var(--radius-2xl);
          }
          .rounded-full {
            border-radius: calc(infinity * 1px);
          }
          .rounded-lg {
            border-radius: var(--radius-lg);
          }
          .rounded-xl {
            border-radius: var(--radius-xl);
          }
          .border {
            border-style: var(--tw-border-style);
            border-width: 1px;
          }
          .border-t {
            border-top-style: var(--tw-border-style);
            border-top-width: 1px;
          }
          .border-r {
            border-right-style: var(--tw-border-style);
            border-right-width: 1px;
          }
          .border-b {
            border-bottom-style: var(--tw-border-style);
            border-bottom-width: 1px;
          }
          .border-border {
            border-color: var(--color-border);
          }
          .bg-amber {
            background-color: var(--color-amber);
          }
          .bg-amber-light {
            background-color: var(--color-amber-light);
          }
          .bg-background {
            background-color: var(--color-background);
          }
          .bg-blue-mid {
            background-color: var(--color-blue-mid);
          }
          .bg-blue-soft {
            background-color: var(--color-blue-soft);
          }
          .bg-border {
            background-color: var(--color-border);
          }
          .bg-card {
            background-color: var(--color-card);
          }
          .bg-foreground\/10 {
            background-color: color-mix(in srgb, #1e1b18 10%, transparent);
            @supports (color: color-mix(in lab, red, red)) {
              background-color: color-mix(
                in oklab,
                var(--color-foreground) 10%,
                transparent
              );
            }
          }
          .bg-green {
            background-color: var(--color-green);
          }
          .bg-green-soft {
            background-color: var(--color-green-soft);
          }
          .bg-input {
            background-color: var(--color-input);
          }
          .bg-muted {
            background-color: var(--color-muted);
          }
          .bg-muted-foreground {
            background-color: var(--color-muted-foreground);
          }
          .bg-primary {
            background-color: var(--color-primary);
          }
          .bg-primary-foreground\/10 {
            background-color: color-mix(in srgb, #ffffff 10%, transparent);
            @supports (color: color-mix(in lab, red, red)) {
              background-color: color-mix(
                in oklab,
                var(--color-primary-foreground) 10%,
                transparent
              );
            }
          }
          .bg-primary-foreground\/20 {
            background-color: color-mix(in srgb, #ffffff 20%, transparent);
            @supports (color: color-mix(in lab, red, red)) {
              background-color: color-mix(
                in oklab,
                var(--color-primary-foreground) 20%,
                transparent
              );
            }
          }
          .bg-red {
            background-color: var(--color-red);
          }
          .bg-red-soft {
            background-color: var(--color-red-soft);
          }
          .bg-red-soft\/30 {
            background-color: color-mix(in srgb, #fee2e2 30%, transparent);
            @supports (color: color-mix(in lab, red, red)) {
              background-color: color-mix(
                in oklab,
                var(--color-red-soft) 30%,
                transparent
              );
            }
          }
          .bg-secondary {
            background-color: var(--color-secondary);
          }
          .bg-sidebar {
            background-color: var(--color-sidebar);
          }
          .bg-sidebar-active {
            background-color: var(--color-sidebar-active);
          }
          .p-1 {
            padding: calc(var(--spacing) * 1);
          }
          .p-3 {
            padding: calc(var(--spacing) * 3);
          }
          .p-4 {
            padding: calc(var(--spacing) * 4);
          }
          .p-5 {
            padding: calc(var(--spacing) * 5);
          }
          .px-2 {
            padding-inline: calc(var(--spacing) * 2);
          }
          .px-2\.5 {
            padding-inline: calc(var(--spacing) * 2.5);
          }
          .px-3 {
            padding-inline: calc(var(--spacing) * 3);
          }
          .px-3\.5 {
            padding-inline: calc(var(--spacing) * 3.5);
          }
          .px-4 {
            padding-inline: calc(var(--spacing) * 4);
          }
          .px-5 {
            padding-inline: calc(var(--spacing) * 5);
          }
          .px-6 {
            padding-inline: calc(var(--spacing) * 6);
          }
          .px-8 {
            padding-inline: calc(var(--spacing) * 8);
          }
          .px-10 {
            padding-inline: calc(var(--spacing) * 10);
          }
          .px-16 {
            padding-inline: calc(var(--spacing) * 16);
          }
          .py-0\.5 {
            padding-block: calc(var(--spacing) * 0.5);
          }
          .py-1 {
            padding-block: calc(var(--spacing) * 1);
          }
          .py-1\.5 {
            padding-block: calc(var(--spacing) * 1.5);
          }
          .py-2 {
            padding-block: calc(var(--spacing) * 2);
          }
          .py-2\.5 {
            padding-block: calc(var(--spacing) * 2.5);
          }
          .py-3 {
            padding-block: calc(var(--spacing) * 3);
          }
          .py-3\.5 {
            padding-block: calc(var(--spacing) * 3.5);
          }
          .py-4 {
            padding-block: calc(var(--spacing) * 4);
          }
          .py-5 {
            padding-block: calc(var(--spacing) * 5);
          }
          .py-6 {
            padding-block: calc(var(--spacing) * 6);
          }
          .pt-2 {
            padding-top: calc(var(--spacing) * 2);
          }
          .pt-3 {
            padding-top: calc(var(--spacing) * 3);
          }
          .pt-4 {
            padding-top: calc(var(--spacing) * 4);
          }
          .pt-8 {
            padding-top: calc(var(--spacing) * 8);
          }
          .pt-10 {
            padding-top: calc(var(--spacing) * 10);
          }
          .pr-8 {
            padding-right: calc(var(--spacing) * 8);
          }
          .pb-2 {
            padding-bottom: calc(var(--spacing) * 2);
          }
          .pb-4 {
            padding-bottom: calc(var(--spacing) * 4);
          }
          .pb-10 {
            padding-bottom: calc(var(--spacing) * 10);
          }
          .text-center {
            text-align: center;
          }
          .text-right {
            text-align: right;
          }
          .font-body {
            font-family: var(--font-body);
          }
          .font-headings {
            font-family: var(--font-headings);
          }
          .text-2xl {
            font-size: var(--text-2xl);
            line-height: var(--tw-leading, var(--text-2xl--line-height));
          }
          .text-3xl {
            font-size: var(--text-3xl);
            line-height: var(--tw-leading, var(--text-3xl--line-height));
          }
          .text-base {
            font-size: var(--text-base);
            line-height: var(--tw-leading, var(--text-base--line-height));
          }
          .text-lg {
            font-size: var(--text-lg);
            line-height: var(--tw-leading, var(--text-lg--line-height));
          }
          .text-sm {
            font-size: var(--text-sm);
            line-height: var(--tw-leading, var(--text-sm--line-height));
          }
          .text-xl {
            font-size: var(--text-xl);
            line-height: var(--tw-leading, var(--text-xl--line-height));
          }
          .text-xs {
            font-size: var(--text-xs);
            line-height: var(--tw-leading, var(--text-xs--line-height));
          }
          .leading-relaxed {
            --tw-leading: var(--leading-relaxed);
            line-height: var(--leading-relaxed);
          }
          .leading-snug {
            --tw-leading: var(--leading-snug);
            line-height: var(--leading-snug);
          }
          .leading-tight {
            --tw-leading: var(--leading-tight);
            line-height: var(--leading-tight);
          }
          .tracking-wider {
            --tw-tracking: var(--tracking-wider);
            letter-spacing: var(--tracking-wider);
          }
          .tracking-widest {
            --tw-tracking: var(--tracking-widest);
            letter-spacing: var(--tracking-widest);
          }
          .text-amber {
            color: var(--color-amber);
          }
          .text-amber-foreground {
            color: var(--color-amber-foreground);
          }
          .text-border {
            color: var(--color-border);
          }
          .text-foreground {
            color: var(--color-foreground);
          }
          .text-green-foreground {
            color: var(--color-green-foreground);
          }
          .text-muted-foreground {
            color: var(--color-muted-foreground);
          }
          .text-primary {
            color: var(--color-primary);
          }
          .text-primary-foreground {
            color: var(--color-primary-foreground);
          }
          .text-primary-foreground\/60 {
            color: color-mix(in srgb, #ffffff 60%, transparent);
            @supports (color: color-mix(in lab, red, red)) {
              color: color-mix(
                in oklab,
                var(--color-primary-foreground) 60%,
                transparent
              );
            }
          }
          .text-primary-foreground\/70 {
            color: color-mix(in srgb, #ffffff 70%, transparent);
            @supports (color: color-mix(in lab, red, red)) {
              color: color-mix(
                in oklab,
                var(--color-primary-foreground) 70%,
                transparent
              );
            }
          }
          .text-primary-foreground\/80 {
            color: color-mix(in srgb, #ffffff 80%, transparent);
            @supports (color: color-mix(in lab, red, red)) {
              color: color-mix(
                in oklab,
                var(--color-primary-foreground) 80%,
                transparent
              );
            }
          }
          .text-red-foreground {
            color: var(--color-red-foreground);
          }
          .text-secondary-foreground {
            color: var(--color-secondary-foreground);
          }
          .text-sidebar-foreground {
            color: var(--color-sidebar-foreground);
          }
          .uppercase {
            text-transform: uppercase;
          }
          .filter {
            filter: var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,)
              var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,)
              var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,);
          }
          .last\:border-0 {
            &:last-child {
              border-style: var(--tw-border-style);
              border-width: 0px;
            }
          }
        }
        @property --tw-border-style {
          syntax: "*";
          inherits: false;
          initial-value: solid;
        }
        @property --tw-leading {
          syntax: "*";
          inherits: false;
        }
        @property --tw-tracking {
          syntax: "*";
          inherits: false;
        }
        @property --tw-blur {
          syntax: "*";
          inherits: false;
        }
        @property --tw-brightness {
          syntax: "*";
          inherits: false;
        }
        @property --tw-contrast {
          syntax: "*";
          inherits: false;
        }
        @property --tw-grayscale {
          syntax: "*";
          inherits: false;
        }
        @property --tw-hue-rotate {
          syntax: "*";
          inherits: false;
        }
        @property --tw-invert {
          syntax: "*";
          inherits: false;
        }
        @property --tw-opacity {
          syntax: "*";
          inherits: false;
        }
        @property --tw-saturate {
          syntax: "*";
          inherits: false;
        }
        @property --tw-sepia {
          syntax: "*";
          inherits: false;
        }
        @property --tw-drop-shadow {
          syntax: "*";
          inherits: false;
        }
        @property --tw-drop-shadow-color {
          syntax: "*";
          inherits: false;
        }
        @property --tw-drop-shadow-alpha {
          syntax: "<percentage>";
          inherits: false;
          initial-value: 100%;
        }
        @property --tw-drop-shadow-size {
          syntax: "*";
          inherits: false;
        }
        @keyframes pulse {
          50% {
            opacity: 0.5;
          }
        }
        @layer properties {
          @supports ((-webkit-hyphens: none) and (not (margin-trim: inline))) or
            ((-moz-orient: inline) and (not (color: rgb(from red r g b)))) {
            *,
            ::before,
            ::after,
            ::backdrop {
              --tw-border-style: solid;
              --tw-leading: initial;
              --tw-tracking: initial;
              --tw-blur: initial;
              --tw-brightness: initial;
              --tw-contrast: initial;
              --tw-grayscale: initial;
              --tw-hue-rotate: initial;
              --tw-invert: initial;
              --tw-opacity: initial;
              --tw-saturate: initial;
              --tw-sepia: initial;
              --tw-drop-shadow: initial;
              --tw-drop-shadow-color: initial;
              --tw-drop-shadow-alpha: 100%;
              --tw-drop-shadow-size: initial;
            }
          }
        }
      </style>
      <link
        rel="preload"
        as="image"
        href="https://storage.googleapis.com/banani-avatars/avatar/female/35-50/North American/0"
      />
      <link
        rel="preload"
        as="image"
        href="https://storage.googleapis.com/banani-avatars/avatar/female/13-17/North American/1"
      />
      <link
        rel="preload"
        as="image"
        href="https://storage.googleapis.com/banani-avatars/avatar/male/13-17/African/2"
      />
      <link
        rel="preload"
        as="image"
        href="https://storage.googleapis.com/banani-avatars/avatar/female/13-17/Hispanic/3"
      />
      <link
        rel="preload"
        as="image"
        href="https://storage.googleapis.com/banani-avatars/avatar/male/13-17/South Asian/4"
      />
      <link
        rel="preload"
        as="image"
        href="https://storage.googleapis.com/banani-avatars/avatar/female/13-17/East Asian/5"
      />
      <link
        rel="preload"
        as="image"
        href="https://storage.googleapis.com/banani-avatars/avatar/male/35-50/African/0"
      />
      <link
        rel="preload"
        as="image"
        href="https://storage.googleapis.com/banani-avatars/avatar/male/35-50/Hispanic/1"
      />
      <link
        rel="preload"
        as="image"
        href="https://storage.googleapis.com/banani-avatars/avatar/female/35-50/East Asian/2"
      />
      <link
        rel="preload"
        as="image"
        href="https://storage.googleapis.com/banani-avatars/avatar/male/35-50/East Asian/3"
      />
      <link
        rel="preload"
        as="image"
        href="https://storage.googleapis.com/banani-avatars/avatar/female/35-50/North American/4"
      />
      <link
        rel="preload"
        as="image"
        href="/api/flow-image/16%3A9%0Ayellow%20school%20bus%20parked%20school%20driveway%20sunny%20day"
      />
      <link
        rel="preload"
        as="image"
        href="/api/flow-image/16%3A9%0Aschool%20bus%20front%20view%20close-up%20warm%20colors"
      />
      <link
        rel="preload"
        as="image"
        href="/api/flow-image/16%3A9%0Ayellow%20school%20bus%20side%20view%20neighborhood%20street"
      />
      <link
        rel="preload"
        as="image"
        href="/api/flow-image/16%3A9%0Aschool%20bus%20parked%20in%20lot%20golden%20hour%20light"
      />
    </head>
    <body>
      <div
        class="flex bg-background font-body"
        style="min-height: 960px"
        data-component="@screens/Dashboard.jsx"
      >
        <div
          class="bg-sidebar flex flex-col border-r border-border"
          style="width: 240px; min-height: 100%"
          data-component="@components/Sidebar.jsx"
        >
          <div class="px-6 py-5 border-b border-border flex items-center gap-3">
            <div
              class="w-9 h-9 rounded-lg bg-primary flex items-center justify-center"
            >
              <span
                class="text-primary-foreground"
                style="
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  flex-shrink: 0;
                  width: 20px;
                  height: 20px;
                "
                data-icon="bus"
                data-component="@globalComponents/Icon.jsx"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20px"
                  height="20px"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.4"
                  >
                    <path
                      d="M8 6v6m7-6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"
                    ></path>
                    <circle cx="7" cy="18" r="2"></circle>
                    <path d="M9 18h5"></path>
                    <circle cx="16" cy="18" r="2"></circle>
                  </g></svg
              ></span>
            </div>
            <div>
              <div
                class="font-headings font-700 text-base text-foreground leading-tight"
              >
                <span data-file="/components/Sidebar.jsx" data-idx="0"
                  >SchoolBus</span
                >
              </div>
              <div class="text-xs text-muted-foreground">
                <span data-file="/components/Sidebar.jsx" data-idx="1"
                  >Transport Hub</span
                >
              </div>
            </div>
          </div>
          <div class="px-4 pt-4 pb-2">
            <div
              class="bg-amber-light rounded-lg px-3 py-2 flex items-center gap-2"
            >
              <span
                class="text-amber-foreground"
                style="
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  flex-shrink: 0;
                  width: 15px;
                  height: 15px;
                "
                data-icon="school"
                data-component="@globalComponents/Icon.jsx"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15px"
                  height="15px"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="3.2"
                  >
                    <path
                      d="M14 21v-3a2 2 0 0 0-4 0v3m8-16.067V21M4 6l7.106-3.79a2 2 0 0 1 1.788 0L20 6"
                    ></path>
                    <path
                      d="m6 11l-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11M6 4.933V21"
                    ></path>
                    <circle cx="12" cy="9" r="2"></circle>
                  </g></svg></span
              ><span class="text-xs font-500 text-amber-foreground"
                ><span data-file="/components/Sidebar.jsx" data-idx="2"
                  >Maplewood Academy</span
                ></span
              >
            </div>
          </div>
          <nav class="flex-1 px-3 pt-2 flex flex-col gap-1">
            <div
              class="text-xs text-muted-foreground font-500 px-3 py-2 uppercase tracking-widest"
            >
              <span data-file="/components/Sidebar.jsx" data-idx="3"
                >Main Menu</span
              >
            </div>
            <a
              class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-500 bg-sidebar-active text-primary"
              data-media-type="banani-button"
              ><span
                class=""
                style="
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  flex-shrink: 0;
                  width: 18px;
                  height: 18px;
                "
                data-icon="layout-dashboard"
                data-component="@globalComponents/Icon.jsx"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18px"
                  height="18px"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.6666666666666665"
                  >
                    <rect width="7" height="9" x="3" y="3" rx="1"></rect>
                    <rect width="7" height="5" x="14" y="3" rx="1"></rect>
                    <rect width="7" height="9" x="14" y="12" rx="1"></rect>
                    <rect width="7" height="5" x="3" y="16" rx="1"></rect>
                  </g></svg></span
              >Dashboard<span
                class="ml-auto w-1.5 h-1.5 rounded-full bg-primary"
              ></span></a
            ><a
              class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-500 text-sidebar-foreground"
              data-media-type="banani-button"
              ><span
                class=""
                style="
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  flex-shrink: 0;
                  width: 18px;
                  height: 18px;
                "
                data-icon="users"
                data-component="@globalComponents/Icon.jsx"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18px"
                  height="18px"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.6666666666666665"
                  >
                    <path
                      d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"
                    ></path>
                    <circle cx="9" cy="7" r="4"></circle>
                  </g></svg></span
              >Students</a
            ><a
              class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-500 text-sidebar-foreground"
              data-media-type="banani-button"
              ><span
                class=""
                style="
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  flex-shrink: 0;
                  width: 18px;
                  height: 18px;
                "
                data-icon="map"
                data-component="@globalComponents/Icon.jsx"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18px"
                  height="18px"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.6666666666666665"
                    d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0zm.894.211v15M9 3.236v15"
                  ></path></svg></span
              >Routes</a
            ><a
              class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-500 text-sidebar-foreground"
              data-media-type="banani-button"
              ><span
                class=""
                style="
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  flex-shrink: 0;
                  width: 18px;
                  height: 18px;
                "
                data-icon="user-circle"
                data-component="@globalComponents/Icon.jsx"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18px"
                  height="18px"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.6666666666666665"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <circle cx="12" cy="10" r="3"></circle>
                    <path
                      d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"
                    ></path>
                  </g></svg></span
              >Drivers</a
            ><a
              class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-500 text-sidebar-foreground"
              data-media-type="banani-button"
              ><span
                class=""
                style="
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  flex-shrink: 0;
                  width: 18px;
                  height: 18px;
                "
                data-icon="bus"
                data-component="@globalComponents/Icon.jsx"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18px"
                  height="18px"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.6666666666666665"
                  >
                    <path
                      d="M8 6v6m7-6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"
                    ></path>
                    <circle cx="7" cy="18" r="2"></circle>
                    <path d="M9 18h5"></path>
                    <circle cx="16" cy="18" r="2"></circle>
                  </g></svg></span
              >Vehicles</a
            ><a
              class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-500 text-sidebar-foreground"
              data-media-type="banani-button"
              ><span
                class=""
                style="
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  flex-shrink: 0;
                  width: 18px;
                  height: 18px;
                "
                data-icon="clipboard-check"
                data-component="@globalComponents/Icon.jsx"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18px"
                  height="18px"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.6666666666666665"
                  >
                    <rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect>
                    <path
                      d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"
                    ></path>
                    <path d="m9 14l2 2l4-4"></path>
                  </g></svg></span
              >Attendance</a
            >
          </nav>
          <div
            class="px-3 pb-4 flex flex-col gap-1 border-t border-border pt-3"
          >
            <a
              class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-500 text-sidebar-foreground"
              data-media-type="banani-button"
              ><span
                class=""
                style="
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  flex-shrink: 0;
                  width: 18px;
                  height: 18px;
                "
                data-icon="bell"
                data-component="@globalComponents/Icon.jsx"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18px"
                  height="18px"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.6666666666666665"
                    d="M10.268 21a2 2 0 0 0 3.464 0m-10.47-5.674A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
                  ></path></svg></span
              >Notifications</a
            ><a
              class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-500 text-sidebar-foreground"
              data-media-type="banani-button"
              ><span
                class=""
                style="
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  flex-shrink: 0;
                  width: 18px;
                  height: 18px;
                "
                data-icon="settings"
                data-component="@globalComponents/Icon.jsx"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18px"
                  height="18px"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.6666666666666665"
                  >
                    <path
                      d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0a2.34 2.34 0 0 0 3.319 1.915a2.34 2.34 0 0 1 2.33 4.033a2.34 2.34 0 0 0 0 3.831a2.34 2.34 0 0 1-2.33 4.033a2.34 2.34 0 0 0-3.319 1.915a2.34 2.34 0 0 1-4.659 0a2.34 2.34 0 0 0-3.32-1.915a2.34 2.34 0 0 1-2.33-4.033a2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"
                    ></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </g></svg></span
              >Settings</a
            >
            <div
              class="mt-2 flex items-center gap-3 px-3 py-2.5 rounded-xl bg-muted"
            >
              <img
                src="https://storage.googleapis.com/banani-avatars/avatar/female/35-50/North American/0"
                class="w-8 h-8 rounded-full"
                data-component="@globalComponents/UserAvatar.jsx"
              />
              <div class="flex-1 min-w-0">
                <div class="text-sm font-500 text-foreground truncate">
                  <span data-file="/components/Sidebar.jsx" data-idx="4"
                    >Sarah Mitchell</span
                  >
                </div>
                <div class="text-xs text-muted-foreground">
                  <span data-file="/components/Sidebar.jsx" data-idx="5"
                    >Administrator</span
                  >
                </div>
              </div>
              <span
                class="text-muted-foreground"
                style="
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  flex-shrink: 0;
                  width: 14px;
                  height: 14px;
                "
                data-icon="chevron-right"
                data-component="@globalComponents/Icon.jsx"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14px"
                  height="14px"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="3.4285714285714284"
                    d="m9 18l6-6l-6-6"
                  ></path></svg
              ></span>
            </div>
          </div>
        </div>
        <div class="flex-1 flex flex-col min-w-0">
          <div
            class="flex items-center justify-between px-8 py-5 bg-card border-b border-border"
          >
            <div>
              <h1
                class="text-2xl font-700 font-headings text-foreground leading-tight"
              >
                <span data-file="/screens/Dashboard.jsx" data-idx="0"
                  >Good morning, Sarah! 👋</span
                >
              </h1>
              <p class="text-sm text-muted-foreground mt-0.5">
                <span data-file="/screens/Dashboard.jsx" data-idx="1"
                  >Monday, June 9 · Morning routes in progress</span
                >
              </p>
            </div>
            <div class="flex items-center gap-3">
              <div
                class="flex items-center gap-2 bg-amber-light text-amber-foreground text-sm font-500 px-4 py-2 rounded-lg"
              >
                <span class="w-2 h-2 rounded-full bg-amber animate-pulse"></span
                ><span data-file="/screens/Dashboard.jsx" data-idx="2"
                  >4 buses live</span
                >
              </div>
              <a
                class="w-9 h-9 bg-muted rounded-lg flex items-center justify-center"
                data-media-type="banani-button"
                ><span
                  class="text-muted-foreground"
                  style="
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    width: 17px;
                    height: 17px;
                  "
                  data-icon="bell"
                  data-component="@globalComponents/Icon.jsx"
                  ><svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17px"
                    height="17px"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="none"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2.823529411764706"
                      d="M10.268 21a2 2 0 0 0 3.464 0m-10.47-5.674A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
                    ></path></svg></span></a
              ><a
                class="w-9 h-9 bg-muted rounded-lg flex items-center justify-center"
                data-media-type="banani-button"
                ><span
                  class="text-muted-foreground"
                  style="
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    width: 17px;
                    height: 17px;
                  "
                  data-icon="search"
                  data-component="@globalComponents/Icon.jsx"
                  ><svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17px"
                    height="17px"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2.823529411764706"
                    >
                      <path d="m21 21l-4.34-4.34"></path>
                      <circle cx="11" cy="11" r="8"></circle>
                    </g></svg></span
              ></a>
            </div>
          </div>
          <div class="flex-1 px-8 py-6 flex flex-col gap-6">
            <div class="grid grid-cols-4 gap-4">
              <div
                class="rounded-xl p-5 flex flex-col gap-3 bg-card"
                style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                data-component="@components/StatCard.jsx"
              >
                <div class="flex items-center justify-between">
                  <div
                    class="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-soft"
                  >
                    <span
                      class="text-primary"
                      style="
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        flex-shrink: 0;
                        width: 20px;
                        height: 20px;
                      "
                      data-icon="users"
                      data-component="@globalComponents/Icon.jsx"
                      ><svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20px"
                        height="20px"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2.4"
                        >
                          <path
                            d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"
                          ></path>
                          <circle cx="9" cy="7" r="4"></circle>
                        </g></svg
                    ></span>
                  </div>
                  <span
                    class="text-muted-foreground"
                    style="
                      display: inline-flex;
                      align-items: center;
                      justify-content: center;
                      flex-shrink: 0;
                      width: 15px;
                      height: 15px;
                    "
                    data-icon="trending-up"
                    data-component="@globalComponents/Icon.jsx"
                    ><svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15px"
                      height="15px"
                      viewBox="0 0 24 24"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="3.2"
                      >
                        <path d="M16 7h6v6"></path>
                        <path d="m22 7l-8.5 8.5l-5-5L2 17"></path>
                      </g></svg
                  ></span>
                </div>
                <div>
                  <div
                    class="text-3xl font-700 font-headings leading-tight text-foreground"
                  >
                    342
                  </div>
                  <div class="text-sm font-500 mt-0.5 text-foreground">
                    <span data-file="/screens/Dashboard.jsx" data-idx="3"
                      >Total Students</span
                    >
                  </div>
                </div>
                <div class="text-xs text-muted-foreground">
                  <span data-file="/screens/Dashboard.jsx" data-idx="4"
                    >+5 enrolled this week</span
                  >
                </div>
              </div>
              <div
                class="rounded-xl p-5 flex flex-col gap-3 bg-card"
                style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                data-component="@components/StatCard.jsx"
              >
                <div class="flex items-center justify-between">
                  <div
                    class="w-10 h-10 rounded-lg flex items-center justify-center bg-green-soft"
                  >
                    <span
                      class="text-green-foreground"
                      style="
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        flex-shrink: 0;
                        width: 20px;
                        height: 20px;
                      "
                      data-icon="route"
                      data-component="@globalComponents/Icon.jsx"
                      ><svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20px"
                        height="20px"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2.4"
                        >
                          <circle cx="6" cy="19" r="3"></circle>
                          <path
                            d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"
                          ></path>
                          <circle cx="18" cy="5" r="3"></circle>
                        </g></svg
                    ></span>
                  </div>
                  <span
                    class="text-muted-foreground"
                    style="
                      display: inline-flex;
                      align-items: center;
                      justify-content: center;
                      flex-shrink: 0;
                      width: 15px;
                      height: 15px;
                    "
                    data-icon="trending-up"
                    data-component="@globalComponents/Icon.jsx"
                    ><svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15px"
                      height="15px"
                      viewBox="0 0 24 24"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="3.2"
                      >
                        <path d="M16 7h6v6"></path>
                        <path d="m22 7l-8.5 8.5l-5-5L2 17"></path>
                      </g></svg
                  ></span>
                </div>
                <div>
                  <div
                    class="text-3xl font-700 font-headings leading-tight text-foreground"
                  >
                    8
                  </div>
                  <div class="text-sm font-500 mt-0.5 text-foreground">
                    <span data-file="/screens/Dashboard.jsx" data-idx="5"
                      >Active Routes Today</span
                    >
                  </div>
                </div>
                <div class="text-xs text-muted-foreground">
                  <span data-file="/screens/Dashboard.jsx" data-idx="6"
                    >2 routes pending</span
                  >
                </div>
              </div>
              <div
                class="rounded-xl p-5 flex flex-col gap-3 bg-card"
                style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                data-component="@components/StatCard.jsx"
              >
                <div class="flex items-center justify-between">
                  <div
                    class="w-10 h-10 rounded-lg flex items-center justify-center bg-amber-light"
                  >
                    <span
                      class="text-amber-foreground"
                      style="
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        flex-shrink: 0;
                        width: 20px;
                        height: 20px;
                      "
                      data-icon="bus"
                      data-component="@globalComponents/Icon.jsx"
                      ><svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20px"
                        height="20px"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2.4"
                        >
                          <path
                            d="M8 6v6m7-6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"
                          ></path>
                          <circle cx="7" cy="18" r="2"></circle>
                          <path d="M9 18h5"></path>
                          <circle cx="16" cy="18" r="2"></circle>
                        </g></svg
                    ></span>
                  </div>
                  <span
                    class="text-muted-foreground"
                    style="
                      display: inline-flex;
                      align-items: center;
                      justify-content: center;
                      flex-shrink: 0;
                      width: 15px;
                      height: 15px;
                    "
                    data-icon="trending-up"
                    data-component="@globalComponents/Icon.jsx"
                    ><svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15px"
                      height="15px"
                      viewBox="0 0 24 24"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="3.2"
                      >
                        <path d="M16 7h6v6"></path>
                        <path d="m22 7l-8.5 8.5l-5-5L2 17"></path>
                      </g></svg
                  ></span>
                </div>
                <div>
                  <div
                    class="text-3xl font-700 font-headings leading-tight text-foreground"
                  >
                    4
                  </div>
                  <div class="text-sm font-500 mt-0.5 text-foreground">
                    <span data-file="/screens/Dashboard.jsx" data-idx="7"
                      >Vehicles On Road</span
                    >
                  </div>
                </div>
                <div class="text-xs text-muted-foreground">
                  <span data-file="/screens/Dashboard.jsx" data-idx="8"
                    >of 12 in fleet</span
                  >
                </div>
              </div>
              <div
                class="rounded-xl p-5 flex flex-col gap-3 bg-primary"
                style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                data-component="@components/StatCard.jsx"
              >
                <div class="flex items-center justify-between">
                  <div
                    class="w-10 h-10 rounded-lg flex items-center justify-center bg-primary-foreground/20"
                  >
                    <span
                      class="text-primary-foreground"
                      style="
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        flex-shrink: 0;
                        width: 20px;
                        height: 20px;
                      "
                      data-icon="clipboard-check"
                      data-component="@globalComponents/Icon.jsx"
                      ><svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20px"
                        height="20px"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2.4"
                        >
                          <rect
                            width="8"
                            height="4"
                            x="8"
                            y="2"
                            rx="1"
                            ry="1"
                          ></rect>
                          <path
                            d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"
                          ></path>
                          <path d="m9 14l2 2l4-4"></path>
                        </g></svg
                    ></span>
                  </div>
                  <span
                    class="text-primary-foreground/60"
                    style="
                      display: inline-flex;
                      align-items: center;
                      justify-content: center;
                      flex-shrink: 0;
                      width: 15px;
                      height: 15px;
                    "
                    data-icon="trending-up"
                    data-component="@globalComponents/Icon.jsx"
                    ><svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15px"
                      height="15px"
                      viewBox="0 0 24 24"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="3.2"
                      >
                        <path d="M16 7h6v6"></path>
                        <path d="m22 7l-8.5 8.5l-5-5L2 17"></path>
                      </g></svg
                  ></span>
                </div>
                <div>
                  <div
                    class="text-3xl font-700 font-headings leading-tight text-primary-foreground"
                  >
                    91%
                  </div>
                  <div
                    class="text-sm font-500 mt-0.5 text-primary-foreground/80"
                  >
                    <span data-file="/screens/Dashboard.jsx" data-idx="9"
                      >Attendance Rate</span
                    >
                  </div>
                </div>
                <div class="text-xs text-primary-foreground/60">
                  <span data-file="/screens/Dashboard.jsx" data-idx="10"
                    >187 of 210 checked in</span
                  >
                </div>
              </div>
            </div>
            <div class="grid grid-cols-3 gap-4">
              <div class="col-span-1 flex flex-col gap-4">
                <div
                  class="bg-card rounded-xl p-5"
                  style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                  data-component="@components/AttendanceBar.jsx"
                >
                  <div class="flex items-center justify-between mb-3">
                    <div>
                      <div class="text-base font-600 text-foreground">
                        <span
                          data-file="/components/AttendanceBar.jsx"
                          data-idx="0"
                          >Today's Attendance</span
                        >
                      </div>
                      <div class="text-xs text-muted-foreground mt-0.5">
                        <span
                          data-file="/components/AttendanceBar.jsx"
                          data-idx="1"
                          >Real-time check-in status</span
                        >
                      </div>
                    </div>
                    <div
                      class="text-3xl font-700 font-headings text-foreground"
                    >
                      89<span class="text-lg text-muted-foreground">%</span>
                    </div>
                  </div>
                  <div
                    class="flex rounded-full overflow-hidden h-3 gap-0.5 mb-3"
                  >
                    <div
                      class="bg-green h-full rounded-full"
                      style="width: 89%"
                    ></div>
                    <div
                      class="bg-red h-full rounded-full"
                      style="width: 4%"
                    ></div>
                    <div
                      class="bg-amber h-full rounded-full"
                      style="width: 7%"
                    ></div>
                  </div>
                  <div class="flex gap-4">
                    <div
                      class="flex items-center gap-1.5 text-xs text-muted-foreground"
                    >
                      <span class="w-2 h-2 rounded-full bg-green"></span
                      ><span
                        ><span
                          data-file="/components/AttendanceBar.jsx"
                          data-idx="2"
                          >Present</span
                        >
                        <strong class="text-foreground">187</strong></span
                      >
                    </div>
                    <div
                      class="flex items-center gap-1.5 text-xs text-muted-foreground"
                    >
                      <span class="w-2 h-2 rounded-full bg-red"></span
                      ><span
                        ><span
                          data-file="/components/AttendanceBar.jsx"
                          data-idx="3"
                          >Absent</span
                        >
                        <strong class="text-foreground">8</strong></span
                      >
                    </div>
                    <div
                      class="flex items-center gap-1.5 text-xs text-muted-foreground"
                    >
                      <span class="w-2 h-2 rounded-full bg-amber"></span
                      ><span
                        ><span
                          data-file="/components/AttendanceBar.jsx"
                          data-idx="4"
                          >Pending</span
                        >
                        <strong class="text-foreground">15</strong></span
                      >
                    </div>
                  </div>
                </div>
                <div
                  class="bg-card rounded-xl p-4"
                  style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                >
                  <div class="text-sm font-600 text-foreground mb-3">
                    <span data-file="/screens/Dashboard.jsx" data-idx="11"
                      >Quick Actions</span
                    >
                  </div>
                  <div class="flex flex-col gap-2">
                    <a
                      class="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-blue-soft text-primary text-sm font-500"
                      data-media-type="banani-button"
                      ><span
                        class=""
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 16px;
                          height: 16px;
                        "
                        data-icon="user-plus"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16px"
                          height="16px"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="3"
                          >
                            <path
                              d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
                            ></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <path d="M19 8v6m3-3h-6"></path>
                          </g></svg></span
                      ><span data-file="/screens/Dashboard.jsx" data-idx="12"
                        >Add New Student</span
                      ></a
                    ><a
                      class="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-amber-light text-amber-foreground text-sm font-500"
                      data-media-type="banani-button"
                      ><span
                        class=""
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 16px;
                          height: 16px;
                        "
                        data-icon="map-plus"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16px"
                          height="16px"
                          viewBox="0 0 24 24"
                        >
                          <path
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="3"
                            d="m11 19l-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V12m-6-6.236V12m3 3v6m3-3h-6M9 3.236v15"
                          ></path></svg></span
                      ><span data-file="/screens/Dashboard.jsx" data-idx="13"
                        >Create Route</span
                      ></a
                    ><a
                      class="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-green-soft text-green-foreground text-sm font-500"
                      data-media-type="banani-button"
                      ><span
                        class=""
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 16px;
                          height: 16px;
                        "
                        data-icon="download"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16px"
                          height="16px"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="3"
                          >
                            <path
                              d="M12 15V3m9 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                            ></path>
                            <path d="m7 10l5 5l5-5"></path>
                          </g></svg></span
                      ><span data-file="/screens/Dashboard.jsx" data-idx="14"
                        >Export Report</span
                      ></a
                    >
                  </div>
                </div>
              </div>
              <div
                class="col-span-2 bg-card rounded-xl p-5"
                style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
              >
                <div class="flex items-center justify-between mb-4">
                  <div>
                    <div class="text-base font-600 text-foreground">
                      <span data-file="/screens/Dashboard.jsx" data-idx="15"
                        >Live Trip Tracker</span
                      >
                    </div>
                    <div class="text-xs text-muted-foreground mt-0.5">
                      <span data-file="/screens/Dashboard.jsx" data-idx="16"
                        >Real-time bus positions · Updated just now</span
                      >
                    </div>
                  </div>
                  <a
                    class="text-xs font-500 text-primary flex items-center gap-1"
                    data-media-type="banani-button"
                    ><span data-file="/screens/Dashboard.jsx" data-idx="17"
                      >View Map</span
                    >
                    <span
                      class=""
                      style="
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        flex-shrink: 0;
                        width: 13px;
                        height: 13px;
                      "
                      data-icon="external-link"
                      data-component="@globalComponents/Icon.jsx"
                      ><svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13px"
                        height="13px"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="3.6923076923076925"
                          d="M15 3h6v6m-11 5L21 3m-3 10v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
                        ></path></svg></span
                  ></a>
                </div>
                <div class="grid grid-cols-2 gap-3">
                  <div
                    class="bg-card rounded-xl p-4 flex flex-col gap-3"
                    style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                    data-component="@components/LiveTripCard.jsx"
                  >
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div
                          class="w-8 h-8 bg-amber-light rounded-lg flex items-center justify-center"
                        >
                          <span
                            class="text-amber-foreground"
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 16px;
                              height: 16px;
                            "
                            data-icon="bus"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16px"
                              height="16px"
                              viewBox="0 0 24 24"
                            >
                              <g
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="3"
                              >
                                <path
                                  d="M8 6v6m7-6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"
                                ></path>
                                <circle cx="7" cy="18" r="2"></circle>
                                <path d="M9 18h5"></path>
                                <circle cx="16" cy="18" r="2"></circle>
                              </g></svg
                          ></span>
                        </div>
                        <div>
                          <div class="text-sm font-600 text-foreground">
                            Bus #01
                          </div>
                          <div class="text-xs text-muted-foreground">
                            Marcus Lee
                          </div>
                        </div>
                      </div>
                      <span
                        class="flex items-center gap-1.5 bg-green-soft text-green-foreground text-xs font-500 px-2.5 py-1 rounded-full"
                        ><span
                          class="w-1.5 h-1.5 rounded-full bg-green inline-block"
                        ></span
                        >On Route</span
                      >
                    </div>
                    <div class="text-sm font-500 text-foreground">
                      Route A – Northside
                    </div>
                    <div>
                      <div
                        class="flex justify-between text-xs text-muted-foreground mb-1.5"
                      >
                        <span
                          >5<!-- -->/<!-- -->8<!-- -->
                          <span
                            data-file="/components/LiveTripCard.jsx"
                            data-idx="0"
                            >stops</span
                          ></span
                        ><span
                          >ETA
                          <!-- -->8:22 AM</span
                        >
                      </div>
                      <div class="w-full bg-muted rounded-full h-2">
                        <div
                          class="bg-primary h-2 rounded-full"
                          style="width: 63%"
                        ></div>
                      </div>
                    </div>
                    <div
                      class="flex items-center gap-1.5 text-xs text-muted-foreground"
                    >
                      <span
                        class=""
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 13px;
                          height: 13px;
                        "
                        data-icon="users"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="13px"
                          height="13px"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="3.6923076923076925"
                          >
                            <path
                              d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"
                            ></path>
                            <circle cx="9" cy="7" r="4"></circle>
                          </g></svg></span
                      ><span
                        >28<!-- -->
                        <span
                          data-file="/components/LiveTripCard.jsx"
                          data-idx="1"
                          >students aboard</span
                        ></span
                      >
                    </div>
                  </div>
                  <div
                    class="bg-card rounded-xl p-4 flex flex-col gap-3"
                    style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                    data-component="@components/LiveTripCard.jsx"
                  >
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div
                          class="w-8 h-8 bg-amber-light rounded-lg flex items-center justify-center"
                        >
                          <span
                            class="text-amber-foreground"
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 16px;
                              height: 16px;
                            "
                            data-icon="bus"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16px"
                              height="16px"
                              viewBox="0 0 24 24"
                            >
                              <g
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="3"
                              >
                                <path
                                  d="M8 6v6m7-6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"
                                ></path>
                                <circle cx="7" cy="18" r="2"></circle>
                                <path d="M9 18h5"></path>
                                <circle cx="16" cy="18" r="2"></circle>
                              </g></svg
                          ></span>
                        </div>
                        <div>
                          <div class="text-sm font-600 text-foreground">
                            Bus #04
                          </div>
                          <div class="text-xs text-muted-foreground">
                            Tom Rivera
                          </div>
                        </div>
                      </div>
                      <span
                        class="flex items-center gap-1.5 bg-green-soft text-green-foreground text-xs font-500 px-2.5 py-1 rounded-full"
                        ><span
                          class="w-1.5 h-1.5 rounded-full bg-green inline-block"
                        ></span
                        >On Route</span
                      >
                    </div>
                    <div class="text-sm font-500 text-foreground">
                      Route B – Eastview
                    </div>
                    <div>
                      <div
                        class="flex justify-between text-xs text-muted-foreground mb-1.5"
                      >
                        <span
                          >3<!-- -->/<!-- -->6<!-- -->
                          <span
                            data-file="/components/LiveTripCard.jsx"
                            data-idx="0"
                            >stops</span
                          ></span
                        ><span
                          >ETA
                          <!-- -->8:42 AM</span
                        >
                      </div>
                      <div class="w-full bg-muted rounded-full h-2">
                        <div
                          class="bg-primary h-2 rounded-full"
                          style="width: 50%"
                        ></div>
                      </div>
                    </div>
                    <div
                      class="flex items-center gap-1.5 text-xs text-muted-foreground"
                    >
                      <span
                        class=""
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 13px;
                          height: 13px;
                        "
                        data-icon="users"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="13px"
                          height="13px"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="3.6923076923076925"
                          >
                            <path
                              d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"
                            ></path>
                            <circle cx="9" cy="7" r="4"></circle>
                          </g></svg></span
                      ><span
                        >22<!-- -->
                        <span
                          data-file="/components/LiveTripCard.jsx"
                          data-idx="1"
                          >students aboard</span
                        ></span
                      >
                    </div>
                  </div>
                  <div
                    class="bg-card rounded-xl p-4 flex flex-col gap-3"
                    style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                    data-component="@components/LiveTripCard.jsx"
                  >
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div
                          class="w-8 h-8 bg-amber-light rounded-lg flex items-center justify-center"
                        >
                          <span
                            class="text-amber-foreground"
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 16px;
                              height: 16px;
                            "
                            data-icon="bus"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16px"
                              height="16px"
                              viewBox="0 0 24 24"
                            >
                              <g
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="3"
                              >
                                <path
                                  d="M8 6v6m7-6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"
                                ></path>
                                <circle cx="7" cy="18" r="2"></circle>
                                <path d="M9 18h5"></path>
                                <circle cx="16" cy="18" r="2"></circle>
                              </g></svg
                          ></span>
                        </div>
                        <div>
                          <div class="text-sm font-600 text-foreground">
                            Bus #07
                          </div>
                          <div class="text-xs text-muted-foreground">
                            Diana Chen
                          </div>
                        </div>
                      </div>
                      <span
                        class="flex items-center gap-1.5 bg-green-soft text-green-foreground text-xs font-500 px-2.5 py-1 rounded-full"
                        ><span
                          class="w-1.5 h-1.5 rounded-full bg-green inline-block"
                        ></span
                        >On Route</span
                      >
                    </div>
                    <div class="text-sm font-500 text-foreground">
                      Route C – Hillside
                    </div>
                    <div>
                      <div
                        class="flex justify-between text-xs text-muted-foreground mb-1.5"
                      >
                        <span
                          >7<!-- -->/<!-- -->7<!-- -->
                          <span
                            data-file="/components/LiveTripCard.jsx"
                            data-idx="0"
                            >stops</span
                          ></span
                        ><span
                          >ETA
                          <!-- -->Arrived</span
                        >
                      </div>
                      <div class="w-full bg-muted rounded-full h-2">
                        <div
                          class="bg-primary h-2 rounded-full"
                          style="width: 100%"
                        ></div>
                      </div>
                    </div>
                    <div
                      class="flex items-center gap-1.5 text-xs text-muted-foreground"
                    >
                      <span
                        class=""
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 13px;
                          height: 13px;
                        "
                        data-icon="users"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="13px"
                          height="13px"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="3.6923076923076925"
                          >
                            <path
                              d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"
                            ></path>
                            <circle cx="9" cy="7" r="4"></circle>
                          </g></svg></span
                      ><span
                        >19<!-- -->
                        <span
                          data-file="/components/LiveTripCard.jsx"
                          data-idx="1"
                          >students aboard</span
                        ></span
                      >
                    </div>
                  </div>
                  <div
                    class="bg-card rounded-xl p-4 flex flex-col gap-3"
                    style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                    data-component="@components/LiveTripCard.jsx"
                  >
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div
                          class="w-8 h-8 bg-amber-light rounded-lg flex items-center justify-center"
                        >
                          <span
                            class="text-amber-foreground"
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 16px;
                              height: 16px;
                            "
                            data-icon="bus"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16px"
                              height="16px"
                              viewBox="0 0 24 24"
                            >
                              <g
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="3"
                              >
                                <path
                                  d="M8 6v6m7-6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"
                                ></path>
                                <circle cx="7" cy="18" r="2"></circle>
                                <path d="M9 18h5"></path>
                                <circle cx="16" cy="18" r="2"></circle>
                              </g></svg
                          ></span>
                        </div>
                        <div>
                          <div class="text-sm font-600 text-foreground">
                            Bus #09
                          </div>
                          <div class="text-xs text-muted-foreground">
                            James Park
                          </div>
                        </div>
                      </div>
                      <span
                        class="flex items-center gap-1.5 bg-green-soft text-green-foreground text-xs font-500 px-2.5 py-1 rounded-full"
                        ><span
                          class="w-1.5 h-1.5 rounded-full bg-green inline-block"
                        ></span
                        >On Route</span
                      >
                    </div>
                    <div class="text-sm font-500 text-foreground">
                      Route D – Westend
                    </div>
                    <div>
                      <div
                        class="flex justify-between text-xs text-muted-foreground mb-1.5"
                      >
                        <span
                          >2<!-- -->/<!-- -->9<!-- -->
                          <span
                            data-file="/components/LiveTripCard.jsx"
                            data-idx="0"
                            >stops</span
                          ></span
                        ><span
                          >ETA
                          <!-- -->9:05 AM</span
                        >
                      </div>
                      <div class="w-full bg-muted rounded-full h-2">
                        <div
                          class="bg-primary h-2 rounded-full"
                          style="width: 22%"
                        ></div>
                      </div>
                    </div>
                    <div
                      class="flex items-center gap-1.5 text-xs text-muted-foreground"
                    >
                      <span
                        class=""
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 13px;
                          height: 13px;
                        "
                        data-icon="users"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="13px"
                          height="13px"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="3.6923076923076925"
                          >
                            <path
                              d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"
                            ></path>
                            <circle cx="9" cy="7" r="4"></circle>
                          </g></svg></span
                      ><span
                        >31<!-- -->
                        <span
                          data-file="/components/LiveTripCard.jsx"
                          data-idx="1"
                          >students aboard</span
                        ></span
                      >
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="grid grid-cols-4 gap-4">
              <div
                class="col-span-1 bg-card rounded-xl p-4"
                style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
              >
                <div class="flex items-center justify-between mb-3">
                  <div class="text-sm font-600 text-foreground">
                    <span data-file="/screens/Dashboard.jsx" data-idx="18"
                      >Students</span
                    >
                  </div>
                  <a
                    class="text-xs text-primary font-500"
                    data-media-type="banani-button"
                    ><span data-file="/screens/Dashboard.jsx" data-idx="19"
                      >View all</span
                    ></a
                  >
                </div>
                <div
                  class="flex items-center gap-3 py-2.5 border-b border-border last:border-0"
                  data-component="@components/StudentRow.jsx"
                >
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar/female/13-17/North American/1"
                    class="w-9 h-9 rounded-full"
                    data-component="@globalComponents/UserAvatar.jsx"
                  />
                  <div class="flex-1 min-w-0">
                    <div class="text-sm font-500 text-foreground truncate">
                      Emma Johnson
                    </div>
                    <div class="text-xs text-muted-foreground">Grade 5</div>
                  </div>
                  <div
                    class="text-xs text-muted-foreground flex items-center gap-1"
                  >
                    <span
                      class=""
                      style="
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        flex-shrink: 0;
                        width: 11px;
                        height: 11px;
                      "
                      data-icon="map-pin"
                      data-component="@globalComponents/Icon.jsx"
                      ><svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11px"
                        height="11px"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="4.363636363636363"
                        >
                          <path
                            d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
                          ></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </g></svg></span
                    >Route A
                  </div>
                  <span
                    class="text-xs font-500 px-2.5 py-1 rounded-full bg-green-soft text-green-foreground"
                    >Present</span
                  >
                </div>
                <div
                  class="flex items-center gap-3 py-2.5 border-b border-border last:border-0"
                  data-component="@components/StudentRow.jsx"
                >
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar/male/13-17/African/2"
                    class="w-9 h-9 rounded-full"
                    data-component="@globalComponents/UserAvatar.jsx"
                  />
                  <div class="flex-1 min-w-0">
                    <div class="text-sm font-500 text-foreground truncate">
                      Noah Williams
                    </div>
                    <div class="text-xs text-muted-foreground">Grade 3</div>
                  </div>
                  <div
                    class="text-xs text-muted-foreground flex items-center gap-1"
                  >
                    <span
                      class=""
                      style="
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        flex-shrink: 0;
                        width: 11px;
                        height: 11px;
                      "
                      data-icon="map-pin"
                      data-component="@globalComponents/Icon.jsx"
                      ><svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11px"
                        height="11px"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="4.363636363636363"
                        >
                          <path
                            d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
                          ></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </g></svg></span
                    >Route B
                  </div>
                  <span
                    class="text-xs font-500 px-2.5 py-1 rounded-full bg-green-soft text-green-foreground"
                    >Present</span
                  >
                </div>
                <div
                  class="flex items-center gap-3 py-2.5 border-b border-border last:border-0"
                  data-component="@components/StudentRow.jsx"
                >
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar/female/13-17/Hispanic/3"
                    class="w-9 h-9 rounded-full"
                    data-component="@globalComponents/UserAvatar.jsx"
                  />
                  <div class="flex-1 min-w-0">
                    <div class="text-sm font-500 text-foreground truncate">
                      Sofia Ramirez
                    </div>
                    <div class="text-xs text-muted-foreground">Grade 6</div>
                  </div>
                  <div
                    class="text-xs text-muted-foreground flex items-center gap-1"
                  >
                    <span
                      class=""
                      style="
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        flex-shrink: 0;
                        width: 11px;
                        height: 11px;
                      "
                      data-icon="map-pin"
                      data-component="@globalComponents/Icon.jsx"
                      ><svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11px"
                        height="11px"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="4.363636363636363"
                        >
                          <path
                            d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
                          ></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </g></svg></span
                    >Route C
                  </div>
                  <span
                    class="text-xs font-500 px-2.5 py-1 rounded-full bg-red-soft text-red-foreground"
                    >Absent</span
                  >
                </div>
                <div
                  class="flex items-center gap-3 py-2.5 border-b border-border last:border-0"
                  data-component="@components/StudentRow.jsx"
                >
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar/male/13-17/South Asian/4"
                    class="w-9 h-9 rounded-full"
                    data-component="@globalComponents/UserAvatar.jsx"
                  />
                  <div class="flex-1 min-w-0">
                    <div class="text-sm font-500 text-foreground truncate">
                      Liam Patel
                    </div>
                    <div class="text-xs text-muted-foreground">Grade 4</div>
                  </div>
                  <div
                    class="text-xs text-muted-foreground flex items-center gap-1"
                  >
                    <span
                      class=""
                      style="
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        flex-shrink: 0;
                        width: 11px;
                        height: 11px;
                      "
                      data-icon="map-pin"
                      data-component="@globalComponents/Icon.jsx"
                      ><svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11px"
                        height="11px"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="4.363636363636363"
                        >
                          <path
                            d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
                          ></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </g></svg></span
                    >Route A
                  </div>
                  <span
                    class="text-xs font-500 px-2.5 py-1 rounded-full bg-amber-light text-amber-foreground"
                    >Pending</span
                  >
                </div>
                <div
                  class="flex items-center gap-3 py-2.5 border-b border-border last:border-0"
                  data-component="@components/StudentRow.jsx"
                >
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar/female/13-17/East Asian/5"
                    class="w-9 h-9 rounded-full"
                    data-component="@globalComponents/UserAvatar.jsx"
                  />
                  <div class="flex-1 min-w-0">
                    <div class="text-sm font-500 text-foreground truncate">
                      Chloe Kim
                    </div>
                    <div class="text-xs text-muted-foreground">Grade 2</div>
                  </div>
                  <div
                    class="text-xs text-muted-foreground flex items-center gap-1"
                  >
                    <span
                      class=""
                      style="
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        flex-shrink: 0;
                        width: 11px;
                        height: 11px;
                      "
                      data-icon="map-pin"
                      data-component="@globalComponents/Icon.jsx"
                      ><svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11px"
                        height="11px"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="4.363636363636363"
                        >
                          <path
                            d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
                          ></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </g></svg></span
                    >Route D
                  </div>
                  <span
                    class="text-xs font-500 px-2.5 py-1 rounded-full bg-green-soft text-green-foreground"
                    >Present</span
                  >
                </div>
              </div>
              <div
                class="col-span-1 bg-card rounded-xl p-4"
                style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
              >
                <div class="flex items-center justify-between mb-3">
                  <div class="text-sm font-600 text-foreground">
                    <span data-file="/screens/Dashboard.jsx" data-idx="20"
                      >Drivers</span
                    >
                  </div>
                  <a
                    class="text-xs text-primary font-500"
                    data-media-type="banani-button"
                    ><span data-file="/screens/Dashboard.jsx" data-idx="21"
                      >View all</span
                    ></a
                  >
                </div>
                <div
                  class="flex items-center gap-3 py-2.5 border-b border-border last:border-0"
                  data-component="@components/DriverCard.jsx"
                >
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar/male/35-50/African/0"
                    class="w-9 h-9 rounded-full"
                    data-component="@globalComponents/UserAvatar.jsx"
                  />
                  <div class="flex-1 min-w-0">
                    <div class="text-sm font-500 text-foreground">
                      Marcus Lee
                    </div>
                    <div
                      class="text-xs text-muted-foreground flex items-center gap-1"
                    >
                      <span
                        class=""
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 11px;
                          height: 11px;
                        "
                        data-icon="bus"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="11px"
                          height="11px"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="4.363636363636363"
                          >
                            <path
                              d="M8 6v6m7-6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"
                            ></path>
                            <circle cx="7" cy="18" r="2"></circle>
                            <path d="M9 18h5"></path>
                            <circle cx="16" cy="18" r="2"></circle>
                          </g></svg></span
                      >Bus #01
                    </div>
                  </div>
                  <div class="text-right">
                    <span
                      class="text-xs font-500 px-2 py-1 rounded-full bg-green-soft text-green-foreground"
                      ><span data-file="/components/DriverCard.jsx" data-idx="0"
                        >On Duty</span
                      ></span
                    >
                    <div class="text-xs text-muted-foreground mt-1">
                      2<!-- -->
                      <span data-file="/components/DriverCard.jsx" data-idx="2"
                        >trips today</span
                      >
                    </div>
                  </div>
                </div>
                <div
                  class="flex items-center gap-3 py-2.5 border-b border-border last:border-0"
                  data-component="@components/DriverCard.jsx"
                >
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar/male/35-50/Hispanic/1"
                    class="w-9 h-9 rounded-full"
                    data-component="@globalComponents/UserAvatar.jsx"
                  />
                  <div class="flex-1 min-w-0">
                    <div class="text-sm font-500 text-foreground">
                      Tom Rivera
                    </div>
                    <div
                      class="text-xs text-muted-foreground flex items-center gap-1"
                    >
                      <span
                        class=""
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 11px;
                          height: 11px;
                        "
                        data-icon="bus"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="11px"
                          height="11px"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="4.363636363636363"
                          >
                            <path
                              d="M8 6v6m7-6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"
                            ></path>
                            <circle cx="7" cy="18" r="2"></circle>
                            <path d="M9 18h5"></path>
                            <circle cx="16" cy="18" r="2"></circle>
                          </g></svg></span
                      >Bus #04
                    </div>
                  </div>
                  <div class="text-right">
                    <span
                      class="text-xs font-500 px-2 py-1 rounded-full bg-green-soft text-green-foreground"
                      ><span data-file="/components/DriverCard.jsx" data-idx="0"
                        >On Duty</span
                      ></span
                    >
                    <div class="text-xs text-muted-foreground mt-1">
                      1<!-- -->
                      <span data-file="/components/DriverCard.jsx" data-idx="2"
                        >trips today</span
                      >
                    </div>
                  </div>
                </div>
                <div
                  class="flex items-center gap-3 py-2.5 border-b border-border last:border-0"
                  data-component="@components/DriverCard.jsx"
                >
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar/female/35-50/East Asian/2"
                    class="w-9 h-9 rounded-full"
                    data-component="@globalComponents/UserAvatar.jsx"
                  />
                  <div class="flex-1 min-w-0">
                    <div class="text-sm font-500 text-foreground">
                      Diana Chen
                    </div>
                    <div
                      class="text-xs text-muted-foreground flex items-center gap-1"
                    >
                      <span
                        class=""
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 11px;
                          height: 11px;
                        "
                        data-icon="bus"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="11px"
                          height="11px"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="4.363636363636363"
                          >
                            <path
                              d="M8 6v6m7-6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"
                            ></path>
                            <circle cx="7" cy="18" r="2"></circle>
                            <path d="M9 18h5"></path>
                            <circle cx="16" cy="18" r="2"></circle>
                          </g></svg></span
                      >Bus #07
                    </div>
                  </div>
                  <div class="text-right">
                    <span
                      class="text-xs font-500 px-2 py-1 rounded-full bg-green-soft text-green-foreground"
                      ><span data-file="/components/DriverCard.jsx" data-idx="0"
                        >On Duty</span
                      ></span
                    >
                    <div class="text-xs text-muted-foreground mt-1">
                      3<!-- -->
                      <span data-file="/components/DriverCard.jsx" data-idx="2"
                        >trips today</span
                      >
                    </div>
                  </div>
                </div>
                <div
                  class="flex items-center gap-3 py-2.5 border-b border-border last:border-0"
                  data-component="@components/DriverCard.jsx"
                >
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar/male/35-50/East Asian/3"
                    class="w-9 h-9 rounded-full"
                    data-component="@globalComponents/UserAvatar.jsx"
                  />
                  <div class="flex-1 min-w-0">
                    <div class="text-sm font-500 text-foreground">
                      James Park
                    </div>
                    <div
                      class="text-xs text-muted-foreground flex items-center gap-1"
                    >
                      <span
                        class=""
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 11px;
                          height: 11px;
                        "
                        data-icon="bus"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="11px"
                          height="11px"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="4.363636363636363"
                          >
                            <path
                              d="M8 6v6m7-6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"
                            ></path>
                            <circle cx="7" cy="18" r="2"></circle>
                            <path d="M9 18h5"></path>
                            <circle cx="16" cy="18" r="2"></circle>
                          </g></svg></span
                      >Bus #09
                    </div>
                  </div>
                  <div class="text-right">
                    <span
                      class="text-xs font-500 px-2 py-1 rounded-full bg-green-soft text-green-foreground"
                      ><span data-file="/components/DriverCard.jsx" data-idx="0"
                        >On Duty</span
                      ></span
                    >
                    <div class="text-xs text-muted-foreground mt-1">
                      1<!-- -->
                      <span data-file="/components/DriverCard.jsx" data-idx="2"
                        >trips today</span
                      >
                    </div>
                  </div>
                </div>
                <div
                  class="flex items-center gap-3 py-2.5 border-b border-border last:border-0"
                  data-component="@components/DriverCard.jsx"
                >
                  <img
                    src="https://storage.googleapis.com/banani-avatars/avatar/female/35-50/North American/4"
                    class="w-9 h-9 rounded-full"
                    data-component="@globalComponents/UserAvatar.jsx"
                  />
                  <div class="flex-1 min-w-0">
                    <div class="text-sm font-500 text-foreground">
                      Karen Smith
                    </div>
                    <div
                      class="text-xs text-muted-foreground flex items-center gap-1"
                    >
                      <span
                        class=""
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 11px;
                          height: 11px;
                        "
                        data-icon="bus"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="11px"
                          height="11px"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="4.363636363636363"
                          >
                            <path
                              d="M8 6v6m7-6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"
                            ></path>
                            <circle cx="7" cy="18" r="2"></circle>
                            <path d="M9 18h5"></path>
                            <circle cx="16" cy="18" r="2"></circle>
                          </g></svg></span
                      >Bus #02
                    </div>
                  </div>
                  <div class="text-right">
                    <span
                      class="text-xs font-500 px-2 py-1 rounded-full bg-muted text-muted-foreground"
                      ><span data-file="/components/DriverCard.jsx" data-idx="1"
                        >Off Duty</span
                      ></span
                    >
                    <div class="text-xs text-muted-foreground mt-1">
                      0<!-- -->
                      <span data-file="/components/DriverCard.jsx" data-idx="2"
                        >trips today</span
                      >
                    </div>
                  </div>
                </div>
              </div>
              <div
                class="col-span-1 bg-card rounded-xl p-4"
                style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
              >
                <div class="flex items-center justify-between mb-3">
                  <div class="text-sm font-600 text-foreground">
                    <span data-file="/screens/Dashboard.jsx" data-idx="22"
                      >Fleet</span
                    >
                  </div>
                  <a
                    class="text-xs text-primary font-500"
                    data-media-type="banani-button"
                    ><span data-file="/screens/Dashboard.jsx" data-idx="23"
                      >View all</span
                    ></a
                  >
                </div>
                <div class="grid grid-cols-2 gap-2">
                  <div
                    class="bg-card rounded-xl overflow-hidden"
                    style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                    data-component="@components/VehicleCard.jsx"
                  >
                    <img
                      data-query="yellow school bus parked school driveway sunny day"
                      data-aspect-ratio="16:9"
                      style="height: 90px; object-fit: cover"
                      src="https://storage.googleapis.com/banani-generated-images/generated-images/889e4908-02cd-424e-82b2-2bb0b9a4dd4b.jpg"
                      class="w-full"
                      data-component="@globalComponents/Image.jsx"
                    />
                    <div class="p-3">
                      <div class="flex justify-between items-start mb-1">
                        <div class="text-sm font-600 text-foreground">
                          Bus #01
                        </div>
                        <span
                          class="text-xs font-500 px-2 py-0.5 rounded-full bg-green-soft text-green-foreground"
                          ><span
                            data-file="/components/VehicleCard.jsx"
                            data-idx="0"
                            >Operational</span
                          ></span
                        >
                      </div>
                      <div class="text-xs text-muted-foreground">SCH-1042</div>
                      <div
                        class="flex items-center gap-1 mt-1.5 text-xs text-muted-foreground"
                      >
                        <span
                          class=""
                          style="
                            display: inline-flex;
                            align-items: center;
                            justify-content: center;
                            flex-shrink: 0;
                            width: 11px;
                            height: 11px;
                          "
                          data-icon="users"
                          data-component="@globalComponents/Icon.jsx"
                          ><svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="11px"
                            height="11px"
                            viewBox="0 0 24 24"
                          >
                            <g
                              fill="none"
                              stroke="currentColor"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              stroke-width="4.363636363636363"
                            >
                              <path
                                d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"
                              ></path>
                              <circle cx="9" cy="7" r="4"></circle>
                            </g></svg></span
                        ><span
                          >42<!-- -->
                          <span
                            data-file="/components/VehicleCard.jsx"
                            data-idx="3"
                            >seats</span
                          ></span
                        >
                      </div>
                    </div>
                  </div>
                  <div
                    class="bg-card rounded-xl overflow-hidden"
                    style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                    data-component="@components/VehicleCard.jsx"
                  >
                    <img
                      data-query="school bus front view close-up warm colors"
                      data-aspect-ratio="16:9"
                      style="height: 90px; object-fit: cover"
                      src="https://storage.googleapis.com/banani-generated-images/generated-images/1d93b0ea-594e-4927-8923-a10c43c90064.jpg"
                      class="w-full"
                      data-component="@globalComponents/Image.jsx"
                    />
                    <div class="p-3">
                      <div class="flex justify-between items-start mb-1">
                        <div class="text-sm font-600 text-foreground">
                          Bus #02
                        </div>
                        <span
                          class="text-xs font-500 px-2 py-0.5 rounded-full bg-red-soft text-red-foreground"
                          ><span
                            data-file="/components/VehicleCard.jsx"
                            data-idx="1"
                            >Maintenance</span
                          ></span
                        >
                      </div>
                      <div class="text-xs text-muted-foreground">SCH-1051</div>
                      <div
                        class="flex items-center gap-1 mt-1.5 text-xs text-muted-foreground"
                      >
                        <span
                          class=""
                          style="
                            display: inline-flex;
                            align-items: center;
                            justify-content: center;
                            flex-shrink: 0;
                            width: 11px;
                            height: 11px;
                          "
                          data-icon="users"
                          data-component="@globalComponents/Icon.jsx"
                          ><svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="11px"
                            height="11px"
                            viewBox="0 0 24 24"
                          >
                            <g
                              fill="none"
                              stroke="currentColor"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              stroke-width="4.363636363636363"
                            >
                              <path
                                d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"
                              ></path>
                              <circle cx="9" cy="7" r="4"></circle>
                            </g></svg></span
                        ><span
                          >38<!-- -->
                          <span
                            data-file="/components/VehicleCard.jsx"
                            data-idx="3"
                            >seats</span
                          ></span
                        >
                      </div>
                    </div>
                  </div>
                  <div
                    class="bg-card rounded-xl overflow-hidden"
                    style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                    data-component="@components/VehicleCard.jsx"
                  >
                    <img
                      data-query="yellow school bus side view neighborhood street"
                      data-aspect-ratio="16:9"
                      style="height: 90px; object-fit: cover"
                      src="https://storage.googleapis.com/banani-generated-images/generated-images/48cfd3f5-8e3f-4264-8829-b5d279937a6b.jpg"
                      class="w-full"
                      data-component="@globalComponents/Image.jsx"
                    />
                    <div class="p-3">
                      <div class="flex justify-between items-start mb-1">
                        <div class="text-sm font-600 text-foreground">
                          Bus #04
                        </div>
                        <span
                          class="text-xs font-500 px-2 py-0.5 rounded-full bg-green-soft text-green-foreground"
                          ><span
                            data-file="/components/VehicleCard.jsx"
                            data-idx="0"
                            >Operational</span
                          ></span
                        >
                      </div>
                      <div class="text-xs text-muted-foreground">SCH-1063</div>
                      <div
                        class="flex items-center gap-1 mt-1.5 text-xs text-muted-foreground"
                      >
                        <span
                          class=""
                          style="
                            display: inline-flex;
                            align-items: center;
                            justify-content: center;
                            flex-shrink: 0;
                            width: 11px;
                            height: 11px;
                          "
                          data-icon="users"
                          data-component="@globalComponents/Icon.jsx"
                          ><svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="11px"
                            height="11px"
                            viewBox="0 0 24 24"
                          >
                            <g
                              fill="none"
                              stroke="currentColor"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              stroke-width="4.363636363636363"
                            >
                              <path
                                d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"
                              ></path>
                              <circle cx="9" cy="7" r="4"></circle>
                            </g></svg></span
                        ><span
                          >44<!-- -->
                          <span
                            data-file="/components/VehicleCard.jsx"
                            data-idx="3"
                            >seats</span
                          ></span
                        >
                      </div>
                    </div>
                  </div>
                  <div
                    class="bg-card rounded-xl overflow-hidden"
                    style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                    data-component="@components/VehicleCard.jsx"
                  >
                    <img
                      data-query="school bus parked in lot golden hour light"
                      data-aspect-ratio="16:9"
                      style="height: 90px; object-fit: cover"
                      src="https://storage.googleapis.com/banani-generated-images/generated-images/01b41c79-83bf-4b06-b8f3-5e0840cd2e01.jpg"
                      class="w-full"
                      data-component="@globalComponents/Image.jsx"
                    />
                    <div class="p-3">
                      <div class="flex justify-between items-start mb-1">
                        <div class="text-sm font-600 text-foreground">
                          Bus #09
                        </div>
                        <span
                          class="text-xs font-500 px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                          ><span
                            data-file="/components/VehicleCard.jsx"
                            data-idx="2"
                            >Idle</span
                          ></span
                        >
                      </div>
                      <div class="text-xs text-muted-foreground">SCH-1078</div>
                      <div
                        class="flex items-center gap-1 mt-1.5 text-xs text-muted-foreground"
                      >
                        <span
                          class=""
                          style="
                            display: inline-flex;
                            align-items: center;
                            justify-content: center;
                            flex-shrink: 0;
                            width: 11px;
                            height: 11px;
                          "
                          data-icon="users"
                          data-component="@globalComponents/Icon.jsx"
                          ><svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="11px"
                            height="11px"
                            viewBox="0 0 24 24"
                          >
                            <g
                              fill="none"
                              stroke="currentColor"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              stroke-width="4.363636363636363"
                            >
                              <path
                                d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"
                              ></path>
                              <circle cx="9" cy="7" r="4"></circle>
                            </g></svg></span
                        ><span
                          >36<!-- -->
                          <span
                            data-file="/components/VehicleCard.jsx"
                            data-idx="3"
                            >seats</span
                          ></span
                        >
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                class="col-span-1 bg-card rounded-xl p-4"
                style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
              >
                <div class="flex items-center justify-between mb-3">
                  <div class="text-sm font-600 text-foreground">
                    <span data-file="/screens/Dashboard.jsx" data-idx="24"
                      >Routes</span
                    >
                  </div>
                  <a
                    class="text-xs text-primary font-500"
                    data-media-type="banani-button"
                    ><span data-file="/screens/Dashboard.jsx" data-idx="25"
                      >View all</span
                    ></a
                  >
                </div>
                <div class="flex flex-col gap-2">
                  <div
                    class="bg-card rounded-xl p-4 flex items-center gap-4"
                    style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                    data-component="@components/RouteCard.jsx"
                  >
                    <div
                      class="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shrink-0"
                    >
                      <span
                        class="text-primary-foreground"
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 18px;
                          height: 18px;
                        "
                        data-icon="route"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18px"
                          height="18px"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2.6666666666666665"
                          >
                            <circle cx="6" cy="19" r="3"></circle>
                            <path
                              d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"
                            ></path>
                            <circle cx="18" cy="5" r="3"></circle>
                          </g></svg
                      ></span>
                    </div>
                    <div class="flex-1 min-w-0">
                      <div class="flex items-center gap-2 mb-0.5">
                        <span class="text-sm font-600 text-foreground"
                          >Route A</span
                        ><span
                          class="text-xs font-500 px-2 py-0.5 rounded-full bg-green-soft text-green-foreground"
                          ><span
                            data-file="/components/RouteCard.jsx"
                            data-idx="0"
                            >Active</span
                          ></span
                        >
                      </div>
                      <div class="text-xs text-muted-foreground">
                        Northside Loop
                      </div>
                      <div
                        class="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground"
                      >
                        <span class="flex items-center gap-1"
                          ><span
                            class=""
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 11px;
                              height: 11px;
                            "
                            data-icon="map-pin"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="11px"
                              height="11px"
                              viewBox="0 0 24 24"
                            >
                              <g
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="4.363636363636363"
                              >
                                <path
                                  d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
                                ></path>
                                <circle cx="12" cy="10" r="3"></circle>
                              </g></svg></span
                          >8<!-- -->
                          <span
                            data-file="/components/RouteCard.jsx"
                            data-idx="2"
                            >stops</span
                          ></span
                        ><span class="flex items-center gap-1"
                          ><span
                            class=""
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 11px;
                              height: 11px;
                            "
                            data-icon="navigation"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="11px"
                              height="11px"
                              viewBox="0 0 24 24"
                            >
                              <path
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="4.363636363636363"
                                d="m3 11l19-9l-9 19l-2-8z"
                              ></path></svg></span
                          >14.2 km</span
                        ><span class="flex items-center gap-1"
                          ><span
                            class=""
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 11px;
                              height: 11px;
                            "
                            data-icon="users"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="11px"
                              height="11px"
                              viewBox="0 0 24 24"
                            >
                              <g
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="4.363636363636363"
                              >
                                <path
                                  d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"
                                ></path>
                                <circle cx="9" cy="7" r="4"></circle>
                              </g></svg></span
                          >28</span
                        >
                      </div>
                    </div>
                    <a
                      class="w-8 h-8 rounded-lg bg-muted flex items-center justify-center"
                      data-media-type="banani-button"
                      ><span
                        class="text-muted-foreground"
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 15px;
                          height: 15px;
                        "
                        data-icon="chevron-right"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15px"
                          height="15px"
                          viewBox="0 0 24 24"
                        >
                          <path
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="3.2"
                            d="m9 18l6-6l-6-6"
                          ></path></svg></span
                    ></a>
                  </div>
                  <div
                    class="bg-card rounded-xl p-4 flex items-center gap-4"
                    style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                    data-component="@components/RouteCard.jsx"
                  >
                    <div
                      class="w-10 h-10 rounded-xl bg-green flex items-center justify-center shrink-0"
                    >
                      <span
                        class="text-primary-foreground"
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 18px;
                          height: 18px;
                        "
                        data-icon="route"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18px"
                          height="18px"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2.6666666666666665"
                          >
                            <circle cx="6" cy="19" r="3"></circle>
                            <path
                              d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"
                            ></path>
                            <circle cx="18" cy="5" r="3"></circle>
                          </g></svg
                      ></span>
                    </div>
                    <div class="flex-1 min-w-0">
                      <div class="flex items-center gap-2 mb-0.5">
                        <span class="text-sm font-600 text-foreground"
                          >Route B</span
                        ><span
                          class="text-xs font-500 px-2 py-0.5 rounded-full bg-green-soft text-green-foreground"
                          ><span
                            data-file="/components/RouteCard.jsx"
                            data-idx="0"
                            >Active</span
                          ></span
                        >
                      </div>
                      <div class="text-xs text-muted-foreground">
                        Eastview Drive
                      </div>
                      <div
                        class="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground"
                      >
                        <span class="flex items-center gap-1"
                          ><span
                            class=""
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 11px;
                              height: 11px;
                            "
                            data-icon="map-pin"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="11px"
                              height="11px"
                              viewBox="0 0 24 24"
                            >
                              <g
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="4.363636363636363"
                              >
                                <path
                                  d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
                                ></path>
                                <circle cx="12" cy="10" r="3"></circle>
                              </g></svg></span
                          >6<!-- -->
                          <span
                            data-file="/components/RouteCard.jsx"
                            data-idx="2"
                            >stops</span
                          ></span
                        ><span class="flex items-center gap-1"
                          ><span
                            class=""
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 11px;
                              height: 11px;
                            "
                            data-icon="navigation"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="11px"
                              height="11px"
                              viewBox="0 0 24 24"
                            >
                              <path
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="4.363636363636363"
                                d="m3 11l19-9l-9 19l-2-8z"
                              ></path></svg></span
                          >9.8 km</span
                        ><span class="flex items-center gap-1"
                          ><span
                            class=""
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 11px;
                              height: 11px;
                            "
                            data-icon="users"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="11px"
                              height="11px"
                              viewBox="0 0 24 24"
                            >
                              <g
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="4.363636363636363"
                              >
                                <path
                                  d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"
                                ></path>
                                <circle cx="9" cy="7" r="4"></circle>
                              </g></svg></span
                          >22</span
                        >
                      </div>
                    </div>
                    <a
                      class="w-8 h-8 rounded-lg bg-muted flex items-center justify-center"
                      data-media-type="banani-button"
                      ><span
                        class="text-muted-foreground"
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 15px;
                          height: 15px;
                        "
                        data-icon="chevron-right"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15px"
                          height="15px"
                          viewBox="0 0 24 24"
                        >
                          <path
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="3.2"
                            d="m9 18l6-6l-6-6"
                          ></path></svg></span
                    ></a>
                  </div>
                  <div
                    class="bg-card rounded-xl p-4 flex items-center gap-4"
                    style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                    data-component="@components/RouteCard.jsx"
                  >
                    <div
                      class="w-10 h-10 rounded-xl bg-amber flex items-center justify-center shrink-0"
                    >
                      <span
                        class="text-primary-foreground"
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 18px;
                          height: 18px;
                        "
                        data-icon="route"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18px"
                          height="18px"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2.6666666666666665"
                          >
                            <circle cx="6" cy="19" r="3"></circle>
                            <path
                              d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"
                            ></path>
                            <circle cx="18" cy="5" r="3"></circle>
                          </g></svg
                      ></span>
                    </div>
                    <div class="flex-1 min-w-0">
                      <div class="flex items-center gap-2 mb-0.5">
                        <span class="text-sm font-600 text-foreground"
                          >Route C</span
                        ><span
                          class="text-xs font-500 px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                          ><span
                            data-file="/components/RouteCard.jsx"
                            data-idx="1"
                            >Inactive</span
                          ></span
                        >
                      </div>
                      <div class="text-xs text-muted-foreground">
                        Hillside Circle
                      </div>
                      <div
                        class="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground"
                      >
                        <span class="flex items-center gap-1"
                          ><span
                            class=""
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 11px;
                              height: 11px;
                            "
                            data-icon="map-pin"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="11px"
                              height="11px"
                              viewBox="0 0 24 24"
                            >
                              <g
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="4.363636363636363"
                              >
                                <path
                                  d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
                                ></path>
                                <circle cx="12" cy="10" r="3"></circle>
                              </g></svg></span
                          >7<!-- -->
                          <span
                            data-file="/components/RouteCard.jsx"
                            data-idx="2"
                            >stops</span
                          ></span
                        ><span class="flex items-center gap-1"
                          ><span
                            class=""
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 11px;
                              height: 11px;
                            "
                            data-icon="navigation"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="11px"
                              height="11px"
                              viewBox="0 0 24 24"
                            >
                              <path
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="4.363636363636363"
                                d="m3 11l19-9l-9 19l-2-8z"
                              ></path></svg></span
                          >11.4 km</span
                        ><span class="flex items-center gap-1"
                          ><span
                            class=""
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 11px;
                              height: 11px;
                            "
                            data-icon="users"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="11px"
                              height="11px"
                              viewBox="0 0 24 24"
                            >
                              <g
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="4.363636363636363"
                              >
                                <path
                                  d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"
                                ></path>
                                <circle cx="9" cy="7" r="4"></circle>
                              </g></svg></span
                          >19</span
                        >
                      </div>
                    </div>
                    <a
                      class="w-8 h-8 rounded-lg bg-muted flex items-center justify-center"
                      data-media-type="banani-button"
                      ><span
                        class="text-muted-foreground"
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 15px;
                          height: 15px;
                        "
                        data-icon="chevron-right"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15px"
                          height="15px"
                          viewBox="0 0 24 24"
                        >
                          <path
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="3.2"
                            d="m9 18l6-6l-6-6"
                          ></path></svg></span
                    ></a>
                  </div>
                  <div
                    class="bg-card rounded-xl p-4 flex items-center gap-4"
                    style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06)"
                    data-component="@components/RouteCard.jsx"
                  >
                    <div
                      class="w-10 h-10 rounded-xl bg-blue-mid flex items-center justify-center shrink-0"
                    >
                      <span
                        class="text-primary-foreground"
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 18px;
                          height: 18px;
                        "
                        data-icon="route"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18px"
                          height="18px"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2.6666666666666665"
                          >
                            <circle cx="6" cy="19" r="3"></circle>
                            <path
                              d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"
                            ></path>
                            <circle cx="18" cy="5" r="3"></circle>
                          </g></svg
                      ></span>
                    </div>
                    <div class="flex-1 min-w-0">
                      <div class="flex items-center gap-2 mb-0.5">
                        <span class="text-sm font-600 text-foreground"
                          >Route D</span
                        ><span
                          class="text-xs font-500 px-2 py-0.5 rounded-full bg-green-soft text-green-foreground"
                          ><span
                            data-file="/components/RouteCard.jsx"
                            data-idx="0"
                            >Active</span
                          ></span
                        >
                      </div>
                      <div class="text-xs text-muted-foreground">
                        Westend Run
                      </div>
                      <div
                        class="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground"
                      >
                        <span class="flex items-center gap-1"
                          ><span
                            class=""
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 11px;
                              height: 11px;
                            "
                            data-icon="map-pin"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="11px"
                              height="11px"
                              viewBox="0 0 24 24"
                            >
                              <g
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="4.363636363636363"
                              >
                                <path
                                  d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
                                ></path>
                                <circle cx="12" cy="10" r="3"></circle>
                              </g></svg></span
                          >9<!-- -->
                          <span
                            data-file="/components/RouteCard.jsx"
                            data-idx="2"
                            >stops</span
                          ></span
                        ><span class="flex items-center gap-1"
                          ><span
                            class=""
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 11px;
                              height: 11px;
                            "
                            data-icon="navigation"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="11px"
                              height="11px"
                              viewBox="0 0 24 24"
                            >
                              <path
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="4.363636363636363"
                                d="m3 11l19-9l-9 19l-2-8z"
                              ></path></svg></span
                          >16.1 km</span
                        ><span class="flex items-center gap-1"
                          ><span
                            class=""
                            style="
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              flex-shrink: 0;
                              width: 11px;
                              height: 11px;
                            "
                            data-icon="users"
                            data-component="@globalComponents/Icon.jsx"
                            ><svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="11px"
                              height="11px"
                              viewBox="0 0 24 24"
                            >
                              <g
                                fill="none"
                                stroke="currentColor"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="4.363636363636363"
                              >
                                <path
                                  d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"
                                ></path>
                                <circle cx="9" cy="7" r="4"></circle>
                              </g></svg></span
                          >31</span
                        >
                      </div>
                    </div>
                    <a
                      class="w-8 h-8 rounded-lg bg-muted flex items-center justify-center"
                      data-media-type="banani-button"
                      ><span
                        class="text-muted-foreground"
                        style="
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          flex-shrink: 0;
                          width: 15px;
                          height: 15px;
                        "
                        data-icon="chevron-right"
                        data-component="@globalComponents/Icon.jsx"
                        ><svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15px"
                          height="15px"
                          viewBox="0 0 24 24"
                        >
                          <path
                            fill="none"
                            stroke="currentColor"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="3.2"
                            d="m9 18l6-6l-6-6"
                          ></path></svg></span
                    ></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </body>
  </html>
  <script src="https://code.iconify.design/iconify-icon/3.0.0/iconify-icon.min.js"></script>
</div>
