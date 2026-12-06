
// this file is generated — do not edit it


/// <reference types="@sveltejs/kit" />

/**
 * This module provides access to environment variables that are injected _statically_ into your bundle at build time and are limited to _private_ access.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Static environment variables are [loaded by Vite](https://vitejs.dev/guide/env-and-mode.html#env-files) from `.env` files and `process.env` at build time and then statically injected into your bundle at build time, enabling optimisations like dead code elimination.
 * 
 * **_Private_ access:**
 * 
 * - This module cannot be imported into client-side code
 * - This module only includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://svelte.dev/docs/kit/configuration#env) (if configured)
 * 
 * For example, given the following build time environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://site.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { ENVIRONMENT, PUBLIC_BASE_URL } from '$env/static/private';
 * 
 * console.log(ENVIRONMENT); // => "production"
 * console.log(PUBLIC_BASE_URL); // => throws error during build
 * ```
 * 
 * The above values will be the same _even if_ different values for `ENVIRONMENT` or `PUBLIC_BASE_URL` are set at runtime, as they are statically replaced in your code with their build time values.
 */
declare module '$env/static/private' {
	export const npm_package_engines_npm: string;
	export const NVM_INC: string;
	export const COPILOT_HOME: string;
	export const NODE: string;
	export const INIT_CWD: string;
	export const ANDROID_HOME: string;
	export const NVM_CD_FLAGS: string;
	export const GIT_OPTIONAL_LOCKS: string;
	export const SHELL: string;
	export const GIT_CONFIG_VALUE_2: string;
	export const HOMEBREW_REPOSITORY: string;
	export const TMPDIR: string;
	export const npm_config_global_prefix: string;
	export const CONDA_SHLVL: string;
	export const COPILOT_AGENT_SESSION_ID: string;
	export const GIT_CONFIG_VALUE_3: string;
	export const CONDA_PROMPT_MODIFIER: string;
	export const GIT_CONFIG_VALUE_0: string;
	export const SUDO_ASKPASS: string;
	export const ANDROID_SDK_ROOT: string;
	export const FPATH: string;
	export const GIT_CONFIG_VALUE_1: string;
	export const GSETTINGS_SCHEMA_DIR_CONDA_BACKUP: string;
	export const MallocNanoZone: string;
	export const RUBBER_DUCK_AGENT: string;
	export const COLOR: string;
	export const npm_config_noproxy: string;
	export const npm_config_local_prefix: string;
	export const AI_AGENT: string;
	export const GIT_TERMINAL_PROMPT: string;
	export const NVM_DIR: string;
	export const USER: string;
	export const _CONDA_EXE: string;
	export const COMMAND_MODE: string;
	export const npm_config_globalconfig: string;
	export const CONDA_EXE: string;
	export const ANTHROPIC_ADVISOR: string;
	export const COPILOT_CLI_ENABLED_FEATURE_FLAGS: string;
	export const SSH_AUTH_SOCK: string;
	export const __CF_USER_TEXT_ENCODING: string;
	export const npm_execpath: string;
	export const AUTO_APPROVAL: string;
	export const _CE_CONDA: string;
	export const PATH: string;
	export const CLAUDE_CODE_DISABLE_PRECOMPACT_SKIP: string;
	export const GSETTINGS_SCHEMA_DIR: string;
	export const npm_package_json: string;
	export const npm_config_engine_strict: string;
	export const _: string;
	export const npm_config_userconfig: string;
	export const npm_config_init_module: string;
	export const CONDA_PREFIX: string;
	export const GIT_CONFIG_KEY_0: string;
	export const __CFBundleIdentifier: string;
	export const npm_command: string;
	export const GIT_CONFIG_KEY_1: string;
	export const PWD: string;
	export const GIT_CONFIG_KEY_2: string;
	export const JAVA_HOME: string;
	export const npm_lifecycle_event: string;
	export const EDITOR: string;
	export const GIT_CONFIG_KEY_3: string;
	export const npm_package_name: string;
	export const LANG: string;
	export const GIT_CONFIG_COUNT: string;
	export const COPILOT_RUNTIME_PROCESS_FILE_LOGGING: string;
	export const npm_config_npm_version: string;
	export const SSH_ASKPASS_REQUIRE: string;
	export const XPC_FLAGS: string;
	export const npm_package_engines_node: string;
	export const MACH_PORT_RENDEZVOUS_PEER_VALDATION: string;
	export const npm_config_node_gyp: string;
	export const GCM_INTERACTIVE: string;
	export const npm_package_version: string;
	export const COPILOT_CLI_RUN_AS_NODE: string;
	export const SSH_ASKPASS: string;
	export const XPC_SERVICE_NAME: string;
	export const _CE_M: string;
	export const _CONDA_ROOT: string;
	export const COPILOT_MCP_APPS: string;
	export const HOME: string;
	export const SHLVL: string;
	export const AUTO_LOCAL_ROUTING: string;
	export const HOMEBREW_PREFIX: string;
	export const COPILOT_EXP_COPILOT_CLI_EXECUTION_SUBAGENT: string;
	export const npm_config_cache: string;
	export const CONDA_PYTHON_EXE: string;
	export const LOGNAME: string;
	export const npm_lifecycle_script: string;
	export const COPILOT_ENABLE_BUILTIN_GITHUB_MCP: string;
	export const SKILL_CHAR_BUDGET: string;
	export const CONDA_DEFAULT_ENV: string;
	export const NVM_BIN: string;
	export const npm_config_user_agent: string;
	export const GIT_ASKPASS: string;
	export const HOMEBREW_CELLAR: string;
	export const INFOPATH: string;
	export const WINML_LOCAL_MODELS: string;
	export const COPILOT_CLI: string;
	export const COPILOT_EXP_COPILOT_CLI_EXECUTION_SUBAGENT_MODEL: string;
	export const OSLogRateLimit: string;
	export const npm_node_execpath: string;
	export const npm_config_prefix: string;
	export const COPILOT_ASKPASS_ENDPOINT: string;
	export const NODE_ENV: string;
}

/**
 * This module provides access to environment variables that are injected _statically_ into your bundle at build time and are _publicly_ accessible.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Static environment variables are [loaded by Vite](https://vitejs.dev/guide/env-and-mode.html#env-files) from `.env` files and `process.env` at build time and then statically injected into your bundle at build time, enabling optimisations like dead code elimination.
 * 
 * **_Public_ access:**
 * 
 * - This module _can_ be imported into client-side code
 * - **Only** variables that begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) (which defaults to `PUBLIC_`) are included
 * 
 * For example, given the following build time environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://site.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { ENVIRONMENT, PUBLIC_BASE_URL } from '$env/static/public';
 * 
 * console.log(ENVIRONMENT); // => throws error during build
 * console.log(PUBLIC_BASE_URL); // => "http://site.com"
 * ```
 * 
 * The above values will be the same _even if_ different values for `ENVIRONMENT` or `PUBLIC_BASE_URL` are set at runtime, as they are statically replaced in your code with their build time values.
 */
declare module '$env/static/public' {
	
}

/**
 * This module provides access to environment variables set _dynamically_ at runtime and that are limited to _private_ access.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Dynamic environment variables are defined by the platform you're running on. For example if you're using [`adapter-node`](https://github.com/sveltejs/kit/tree/main/packages/adapter-node) (or running [`vite preview`](https://svelte.dev/docs/kit/cli)), this is equivalent to `process.env`.
 * 
 * **_Private_ access:**
 * 
 * - This module cannot be imported into client-side code
 * - This module includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://svelte.dev/docs/kit/configuration#env) (if configured)
 * 
 * > [!NOTE] In `dev`, `$env/dynamic` includes environment variables from `.env`. In `prod`, this behavior will depend on your adapter.
 * 
 * > [!NOTE] To get correct types, environment variables referenced in your code should be declared (for example in an `.env` file), even if they don't have a value until the app is deployed:
 * >
 * > ```env
 * > MY_FEATURE_FLAG=
 * > ```
 * >
 * > You can override `.env` values from the command line like so:
 * >
 * > ```sh
 * > MY_FEATURE_FLAG="enabled" npm run dev
 * > ```
 * 
 * For example, given the following runtime environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://site.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { env } from '$env/dynamic/private';
 * 
 * console.log(env.ENVIRONMENT); // => "production"
 * console.log(env.PUBLIC_BASE_URL); // => undefined
 * ```
 */
declare module '$env/dynamic/private' {
	export const env: {
		npm_package_engines_npm: string;
		NVM_INC: string;
		COPILOT_HOME: string;
		NODE: string;
		INIT_CWD: string;
		ANDROID_HOME: string;
		NVM_CD_FLAGS: string;
		GIT_OPTIONAL_LOCKS: string;
		SHELL: string;
		GIT_CONFIG_VALUE_2: string;
		HOMEBREW_REPOSITORY: string;
		TMPDIR: string;
		npm_config_global_prefix: string;
		CONDA_SHLVL: string;
		COPILOT_AGENT_SESSION_ID: string;
		GIT_CONFIG_VALUE_3: string;
		CONDA_PROMPT_MODIFIER: string;
		GIT_CONFIG_VALUE_0: string;
		SUDO_ASKPASS: string;
		ANDROID_SDK_ROOT: string;
		FPATH: string;
		GIT_CONFIG_VALUE_1: string;
		GSETTINGS_SCHEMA_DIR_CONDA_BACKUP: string;
		MallocNanoZone: string;
		RUBBER_DUCK_AGENT: string;
		COLOR: string;
		npm_config_noproxy: string;
		npm_config_local_prefix: string;
		AI_AGENT: string;
		GIT_TERMINAL_PROMPT: string;
		NVM_DIR: string;
		USER: string;
		_CONDA_EXE: string;
		COMMAND_MODE: string;
		npm_config_globalconfig: string;
		CONDA_EXE: string;
		ANTHROPIC_ADVISOR: string;
		COPILOT_CLI_ENABLED_FEATURE_FLAGS: string;
		SSH_AUTH_SOCK: string;
		__CF_USER_TEXT_ENCODING: string;
		npm_execpath: string;
		AUTO_APPROVAL: string;
		_CE_CONDA: string;
		PATH: string;
		CLAUDE_CODE_DISABLE_PRECOMPACT_SKIP: string;
		GSETTINGS_SCHEMA_DIR: string;
		npm_package_json: string;
		npm_config_engine_strict: string;
		_: string;
		npm_config_userconfig: string;
		npm_config_init_module: string;
		CONDA_PREFIX: string;
		GIT_CONFIG_KEY_0: string;
		__CFBundleIdentifier: string;
		npm_command: string;
		GIT_CONFIG_KEY_1: string;
		PWD: string;
		GIT_CONFIG_KEY_2: string;
		JAVA_HOME: string;
		npm_lifecycle_event: string;
		EDITOR: string;
		GIT_CONFIG_KEY_3: string;
		npm_package_name: string;
		LANG: string;
		GIT_CONFIG_COUNT: string;
		COPILOT_RUNTIME_PROCESS_FILE_LOGGING: string;
		npm_config_npm_version: string;
		SSH_ASKPASS_REQUIRE: string;
		XPC_FLAGS: string;
		npm_package_engines_node: string;
		MACH_PORT_RENDEZVOUS_PEER_VALDATION: string;
		npm_config_node_gyp: string;
		GCM_INTERACTIVE: string;
		npm_package_version: string;
		COPILOT_CLI_RUN_AS_NODE: string;
		SSH_ASKPASS: string;
		XPC_SERVICE_NAME: string;
		_CE_M: string;
		_CONDA_ROOT: string;
		COPILOT_MCP_APPS: string;
		HOME: string;
		SHLVL: string;
		AUTO_LOCAL_ROUTING: string;
		HOMEBREW_PREFIX: string;
		COPILOT_EXP_COPILOT_CLI_EXECUTION_SUBAGENT: string;
		npm_config_cache: string;
		CONDA_PYTHON_EXE: string;
		LOGNAME: string;
		npm_lifecycle_script: string;
		COPILOT_ENABLE_BUILTIN_GITHUB_MCP: string;
		SKILL_CHAR_BUDGET: string;
		CONDA_DEFAULT_ENV: string;
		NVM_BIN: string;
		npm_config_user_agent: string;
		GIT_ASKPASS: string;
		HOMEBREW_CELLAR: string;
		INFOPATH: string;
		WINML_LOCAL_MODELS: string;
		COPILOT_CLI: string;
		COPILOT_EXP_COPILOT_CLI_EXECUTION_SUBAGENT_MODEL: string;
		OSLogRateLimit: string;
		npm_node_execpath: string;
		npm_config_prefix: string;
		COPILOT_ASKPASS_ENDPOINT: string;
		NODE_ENV: string;
		[key: `PUBLIC_${string}`]: undefined;
		[key: `${string}`]: string | undefined;
	}
}

/**
 * This module provides access to environment variables set _dynamically_ at runtime and that are _publicly_ accessible.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Dynamic environment variables are defined by the platform you're running on. For example if you're using [`adapter-node`](https://github.com/sveltejs/kit/tree/main/packages/adapter-node) (or running [`vite preview`](https://svelte.dev/docs/kit/cli)), this is equivalent to `process.env`.
 * 
 * **_Public_ access:**
 * 
 * - This module _can_ be imported into client-side code
 * - **Only** variables that begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) (which defaults to `PUBLIC_`) are included
 * 
 * > [!NOTE] In `dev`, `$env/dynamic` includes environment variables from `.env`. In `prod`, this behavior will depend on your adapter.
 * 
 * > [!NOTE] To get correct types, environment variables referenced in your code should be declared (for example in an `.env` file), even if they don't have a value until the app is deployed:
 * >
 * > ```env
 * > MY_FEATURE_FLAG=
 * > ```
 * >
 * > You can override `.env` values from the command line like so:
 * >
 * > ```sh
 * > MY_FEATURE_FLAG="enabled" npm run dev
 * > ```
 * 
 * For example, given the following runtime environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://example.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { env } from '$env/dynamic/public';
 * console.log(env.ENVIRONMENT); // => undefined, not public
 * console.log(env.PUBLIC_BASE_URL); // => "http://example.com"
 * ```
 * 
 * ```
 * 
 * ```
 */
declare module '$env/dynamic/public' {
	export const env: {
		[key: `PUBLIC_${string}`]: string | undefined;
	}
}
