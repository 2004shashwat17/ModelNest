<script lang="ts">
	// Keep keys in nested template expressions visible to i18next-parser.

	import { getVersionUpdates } from '$lib/apis';
	import { getOllamaVersion } from '$lib/apis/ollama';
	import { WEBUI_BUILD_CHANNEL, WEBUI_VERSION } from '$lib/constants';
	import { WEBUI_NAME, config, settings, showChangelog } from '$lib/stores';
	import { compareVersion } from '$lib/utils';
	import { onMount, getContext } from 'svelte';

	import BuildVersion from '$lib/components/common/BuildVersion.svelte';
	import UserSettingRow from './UserSettingRow.svelte';
	import UserSettingSection from './UserSettingSection.svelte';

	const i18n: any = getContext('i18n');

	let ollamaVersion = '';

	let updateAvailable = null;
	let version = {
		current: '',
		latest: ''
	};

	const actionButtonClass =
		'text-xs text-base-500 transition-colors hover:text-base-900 dark:text-base-500 dark:hover:text-base-0';

	const checkForVersionUpdates = async () => {
		updateAvailable = null;
		version = await getVersionUpdates(localStorage.token).catch((error) => {
			return {
				current: WEBUI_VERSION,
				latest: null
			};
		});

		console.log(version);

		updateAvailable = compareVersion(version.latest, version.current);
		console.log(updateAvailable);
	};

	onMount(async () => {
		ollamaVersion = await getOllamaVersion(localStorage.token).catch((error) => {
			return '';
		});

		if (WEBUI_BUILD_CHANNEL === 'main' && $config?.features?.enable_version_update_check) {
			checkForVersionUpdates();
		}
	});
</script>

<div id="tab-about" class="flex flex-col h-full justify-between text-sm">
	<h2 class="text-sm font-medium text-base-900 dark:text-base-0 mb-4">
		{$i18n.t('settings.personal.about.title')}
	</h2>

	<div class="flex-1 min-h-0 overflow-y-auto scrollbar-hover pr-1.5">
		<UserSettingSection
			title={`${$WEBUI_NAME} ${$i18n.t('settings.personal.about.sections.version.title')}`}
			first
		>
			<UserSettingRow description={$i18n.t('settings.personal.about.seeWhatSNew.description')}>
				<div slot="label" class="flex flex-col text-xs text-base-600 dark:text-base-400">
					<div
						class="flex flex-wrap {($settings?.highContrastMode ?? false)
							? 'items-center'
							: ''} gap-1"
					>
						<BuildVersion />

						{#if WEBUI_BUILD_CHANNEL === 'main' && $config?.features?.enable_version_update_check}
							{#if version.latest === null}
								<span>{$i18n.t('Could not check for updates')}</span>
							{:else}
								<a
									class={($settings?.highContrastMode ?? false)
										? 'inline-flex min-h-6 items-center'
										: ''}
									target="_blank"
								>
									{updateAvailable === null
										? $i18n.t('Checking for updates...')
										: updateAvailable
											? `(v${version.latest} ${$i18n.t('available!')})`
											: $i18n.t('(latest)')}
								</a>
							{/if}
						{/if}
					</div>

					<button
						class="self-start {($settings?.highContrastMode ?? false)
							? 'inline-flex min-h-6 items-center'
							: ''} {actionButtonClass}"
						on:click={() => {
							showChangelog.set(true);
						}}
					>
						<div>{$i18n.t('settings.personal.about.seeWhatSNew.label')}</div>
					</button>
				</div>

				{#if WEBUI_BUILD_CHANNEL === 'main' && $config?.features?.enable_version_update_check}
					<button
						class={actionButtonClass}
						on:click={() => {
							checkForVersionUpdates();
						}}
					>
						{$i18n.t('settings.personal.about.checkForUpdates.label')}
					</button>
				{/if}
			</UserSettingRow>

				<div class="text-xs text-base-600 dark:text-base-400">
					{#if !$WEBUI_NAME.includes('Open WebUI')}
						<span>{$WEBUI_NAME}</span> -
					{/if}
					
				</div>
			{:else}
				<div class="flex flex-wrap gap-x-1.5 gap-y-1 text-xs text-base-400 dark:text-base-600">
					{#each communityLinks as [label, href], idx}
						{#if idx > 0}<span aria-hidden="true">·</span>{/if}
						<a class="hover:text-base-700 dark:hover:text-base-400" {href} target="_blank"
							>{label}</a
						>
					{/each}
				</div>
			{/if}
		</UserSettingSection>

		{#if ollamaVersion}
			<UserSettingSection title={$i18n.t('settings.personal.about.sections.ollamaVersion.title')}>
				<div class="text-xs text-base-600 dark:text-base-400">
					{ollamaVersion ?? 'N/A'}
				</div>
			</UserSettingSection>
		{/if}

		<UserSettingSection>
			<div class="text-xs text-base-400 dark:text-base-500">
				{$i18n.t('Emoji graphics provided by')}
				<a href="https://github.com/2004shashwat17/ModelNest" target="_blank">Twemoji</a>, {$i18n.t(
				)}
			</div>

			<div class="text-xs text-base-400 dark:text-base-500">
				{$i18n.t('Created by')}
				<a class="text-base-500 dark:text-base-400" href="https://github.com/2004shashwat17/ModelNest" target="_blank"
					>Shashwat Saxena</a
				>
			</div>
		</UserSettingSection>
	</div>
</div>
