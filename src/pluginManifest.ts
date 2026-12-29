/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Shows & Show Results Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-shows`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-shows',
  version: '0.1.0-alpha.1',
  moduleId: 'shows',
  kind: 'route-cluster',
  title: 'Shows & Show Results Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@askkim/pedigree-host",
  "@app/moduleHiderIds",
  "@app/ports/imageOptimizer",
  "@domain/alerts",
  "@domain/inputSanitization",
  "@domain/models"
]),
  sourceFileCount: 13,
  sourceFiles: Object.freeze([
  "src/components/ShowsScreen.tsx",
  "src/components/routes/shows.tsx",
  "src/components/shows/ShowsTransferCard.tsx",
  "src/components/speciesDashboard/SpeciesShowEditorHeader.tsx",
  "src/components/speciesDashboard/SpeciesShowFieldsGrid.tsx",
  "src/components/speciesDashboard/SpeciesShowFooter.tsx",
  "src/components/speciesDashboard/SpeciesShowResultsEditor.tsx",
  "src/components/speciesDashboard/SpeciesShowWithdrawalWarning.tsx",
  "src/components/speciesDashboard/SpeciesShowsHeader.tsx",
  "src/components/speciesDashboard/SpeciesShowsList.tsx",
  "src/domain/showDocuments.ts",
  "src/domain/showResults.ts",
  "src/domain/showsTransfer.ts"
]),
});
