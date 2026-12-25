<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { href } from '#lib/i18n.js';
	import * as m from '#lib/paraglide/messages.js';
	import { work } from '#lib/work/index.js';
	import Shot from '#lib/components/ui/Shot.svelte';
	import Seo from '#lib/components/ui/Seo.svelte';
	import ButtonLink from '#lib/components/ui/ButtonLink.svelte';
	import DotPattern from '#lib/components/ui/DotPattern.svelte';
	import { ArrowRight } from '@lucide/svelte';

	const groups = $derived([
		{
			id: 'experience',
			label: m.work_experience_label(),
			items: work.filter((w) => w.kind === 'experience')
		},
		{
			id: 'projects',
			label: m.work_projects_label(),
			items: work.filter((w) => w.kind === 'project')
		}
	]);

	const source = [
		'pub async fn hash_password(password: String) -> Result<String, ApiError> {',
		'    tokio::task::spawn_blocking(move || {',
		'        let salt = SaltString::generate(&mut OsRng);',
		'        Argon2::default()',
		'            .hash_password(password.as_bytes(), &salt)',
		'            .map(|h| h.to_string())',
		'            .map_err(|e| anyhow::anyhow!("password hashing failed: {e}"))',
		'    })',
		'    .await',
		'    .map_err(|e| anyhow::anyhow!(e))?',
		'    .map_err(ApiError::from)',
		'}',
		'',
		'pub async fn verify_password(password: String, hash: String) -> Result<bool, ApiError> {',
		'    tokio::task::spawn_blocking(move || {',
		'        let parsed = PasswordHash::new(&hash).map_err(|e| anyhow::anyhow!("bad hash: {e}"))?;',
		'        Ok::<bool, anyhow::Error>(',
		'            Argon2::default()',
		'                .verify_password(password.as_bytes(), &parsed)',
		'                .is_ok(),',
		'        )',
		'    })',
		'    .await',
		'    .map_err(|e| anyhow::anyhow!(e))?',
		'    .map_err(ApiError::from)',
		'}',
		'',
		'/// Verifies credentials and opens a session. Returns Unauthorized for a wrong',
		'/// username, wrong password or deactivated account.',
		'pub async fn login(',
		'    conn: &mut DbConn,',
		'    username: &str,',
		'    password: &str,',
		'    user_agent: Option<&str>,',
		'    ttl_hours: i64,',
		') -> Result<(Uuid, AuthenticatedUser), ApiError> {',
		'    let username = username.trim().to_lowercase();',
		'',
		'    let Some((user, role_name)) = repos::users::find_by_username(conn, &username).await? else {',
		'        // Check a dummy hash anyway, so an unknown user takes as long as a wrong password.',
		'        let _ = verify_password(password.to_owned(), DUMMY_HASH.to_owned()).await;',
		'        tracing::warn!(target: "audit", username = %username, "login attempt for unknown user");',
		'        return Err(ApiError::Unauthorized);',
		'    };',
		'',
		'    if !verify_password(password.to_owned(), user.password_hash.clone()).await? {',
		'        audit::record(',
		'            conn,',
		'            None,',
		'            AuditAction::UserLoginFailed,',
		'            &user.id,',
		'            Some(json!({ "user_agent": user_agent })),',
		'        )',
		'        .await?;',
		'        return Err(ApiError::Unauthorized);',
		'    }',
		'',
		'    if !user.is_active {',
		'        audit::record(',
		'            conn,',
		'            None,',
		'            AuditAction::UserLoginRefused,',
		'            &user.id,',
		'            Some(json!({ "user_agent": user_agent })),',
		'        )',
		'        .await?;',
		'        return Err(ApiError::AccountDeactivated);',
		'    }'
	];
	const typed = source.findIndex((line) => line.includes('return Err(ApiError::Unauthorized)'));

	const token =
		/(\/\/.*$|#\[.*\]$)|("[^"]*")|\b(pub|async|fn|let|if|else|move|return|await|mut)\b|\b([A-Z][A-Za-z0-9_]*)\b|\b(\d[\d.]*)\b/g;

	const tones = ['text-overlay1', 'text-green', 'text-purple', 'text-yellow', 'text-peach'];
	const paint = (line: string) => {
		const parts: [string, string][] = [];
		let last = 0;
		for (const hit of line.matchAll(token)) {
			if (hit.index > last) parts.push([line.slice(last, hit.index), '']);
			parts.push([hit[0], tones[hit.slice(1).findIndex(Boolean)]]);
			last = hit.index + hit[0].length;
		}
		if (last < line.length) parts.push([line.slice(last), '']);
		return parts;
	};
	const indent = source[typed].length - source[typed].trimStart().length;
</script>

<Seo title={m.work_meta_title()} description={m.work_description()} />

<section
	class="relative isolate -mt-16 flex min-h-[48dvh] flex-col justify-end px-6 pt-24 pb-14 sm:px-8 sm:pb-20"
>
	<div
		aria-hidden="true"
		class="pointer-events-none absolute top-0 left-1/2 -z-10 h-full w-screen -translate-x-1/2 overflow-hidden border-b border-surface0 select-none"
	>
		<div class="absolute top-[74%] left-[44%] size-0 perspective-[1500px]">
			<div class="origin-top-left [transform:rotateX(50deg)_rotateZ(-20deg)]">
				<pre
					class="code absolute left-0 w-max text-xl leading-[2] text-subtext1 sm:text-2xl"
					style="top: calc({typed} * -2em - 1em)"><code
						>{#each source as line, n (n)}<span class="block min-h-[2em]"
								>{#if n === typed}{line.slice(
										0,
										indent
									)}{#each [...line.slice(indent)] as ch, i (i)}<span
											class="ch text-text"
											style="--i: {i}">{ch}</span
										>{/each}{:else}{#each paint(line) as [text, tone], s (s)}<span class={tone}
											>{text}</span
										>{/each}{/if}</span
							>{/each}</code
					></pre>
			</div>
		</div>
		<div
			class="absolute inset-0 mask-[linear-gradient(to_top_right,transparent_62%,black_88%)] backdrop-blur-[2px]"
		></div>
		<div
			class="absolute inset-0 mask-[linear-gradient(to_top_right,transparent_80%,black)] backdrop-blur-[5px]"
		></div>
		<div
			class="absolute inset-0 mask-[linear-gradient(to_top,transparent_55%,black)] backdrop-blur-[6px]"
		></div>
		<div
			class="absolute inset-0 mask-[linear-gradient(to_bottom,transparent_55%,black)] backdrop-blur-[6px]"
		></div>
		<div class="absolute inset-0 bg-linear-to-r from-crust via-crust/40 to-transparent"></div>
		<div class="absolute inset-0 bg-linear-to-b from-crust/40 via-transparent to-crust/80"></div>
	</div>

	<h1 class="text-4xl leading-tight font-bold tracking-tight text-text sm:text-5xl">
		{m.work_title()}.
	</h1>
	<p class="mt-2 max-w-sm text-lg leading-snug font-bold tracking-tight text-overlay1 sm:text-xl">
		{m.work_description()}
	</p>
</section>

<div class="px-6 py-16 sm:px-8 sm:py-24">
	{#each groups as group (group.id)}
		<section class="mt-14 first:mt-0" aria-labelledby="work-{group.id}">
			<h2 id="work-{group.id}" class="text-2xl leading-tight font-bold tracking-tight text-text">
				{group.label}.
			</h2>

			<ul class="mt-4 divide-y divide-surface0 border-y border-surface0">
				{#each group.items as item, i (item.slug)}
					<li>
						<a
							href={resolve(href(`/work/${item.slug}`) as Path)}
							data-spot
							class="group/row relative flex items-center gap-4 py-6 sm:gap-6"
						>
							<span
								aria-hidden="true"
								class="text-4xl leading-none font-medium tracking-tighter text-transparent italic [-webkit-text-stroke:2px_var(--ctp-surface2)] sm:text-5xl"
							>
								{String(i + 1).padStart(2, '0')}
							</span>

							<span class="min-w-0 flex-1">
								<span class="block text-lg leading-tight font-bold">
									<span class="text-text transition-colors group-hover/row:text-accent">
										{item.name}.
									</span>
									<span class="text-overlay1">{item.summary()}.</span>
								</span>
								<span class="mt-3 flex flex-wrap gap-1.5">
									{#each item.tag.split(' - ') as tech (tech)}
										<span class="border border-surface0 px-2 py-0.5 text-[11px] text-subtext0">
											{tech}
										</span>
									{/each}
								</span>
								<span class="mt-3 block text-xs text-subtext0 sm:hidden">
									{item.date}{item.dateEnd ? ` - ${item.dateEnd}` : ''}
								</span>
							</span>

							<span class="shrink-0 text-xs text-subtext0 max-sm:hidden">
								{item.date}{item.dateEnd ? ` - ${item.dateEnd}` : ''}
							</span>
							<span
								class="flex size-10 shrink-0 items-center justify-center border border-surface1 text-subtext0 transition-colors group-hover/row:border-accent group-hover/row:text-accent"
							>
								<ArrowRight class="size-4" aria-hidden="true" />
							</span>

							{#if item.image}
								<span
									aria-hidden="true"
									class="pointer-events-none absolute z-10 hidden w-96 origin-left -translate-y-1/2 [transform:perspective(900px)_rotateY(0deg)_scale(0.94)] overflow-hidden rounded-md border border-surface1 bg-mantle opacity-0 shadow-2xl shadow-crust transition-[opacity,transform] duration-300 ease-out group-hover/row:[transform:perspective(900px)_rotateY(-14deg)_rotateX(4deg)_scale(1)] group-hover/row:opacity-100 motion-reduce:transition-none lg:block"
									style="left: clamp(0px, calc(var(--mx, 0px) + 24px), calc(100% - 24rem)); top: var(--my, 0px);"
								>
									<Shot src={item.image} alt="" fit="contain" sizes="384px" />
								</span>
							{/if}
						</a>
					</li>
				{/each}
			</ul>
		</section>
	{/each}
	<div
		class="relative isolate mt-18 overflow-hidden rounded-lg border border-surface0 bg-base px-6 py-12 text-center shadow-lg shadow-crust/60"
	>
		<DotPattern
			dotClass="text-overlay0/40"
			class="mask-[radial-gradient(ellipse_60%_80%_at_50%_50%,black,transparent)]"
		/>

		<h2 class="text-xl font-bold tracking-tight text-text sm:text-2xl">{m.work_contact_title()}</h2>
		<p class="mx-auto mt-3 max-w-md text-sm leading-relaxed text-subtext1">
			{m.work_contact_text()}
		</p>

		<div class="mt-6 flex justify-center">
			<ButtonLink href={resolve(href('/contact') as Path)}>
				{m.nav_contact()}
			</ButtonLink>
		</div>
	</div>
</div>

<style>
	@keyframes slide {
		from {
			translate: 0 16rem;
		}
	}

	@keyframes type {
		to {
			opacity: 1;
		}
	}

	@keyframes caret {
		from,
		to {
			opacity: 1;
		}
	}

	.ch {
		position: relative;
		background: color-mix(in oklab, var(--ctp-blue) 16%, transparent);
	}

	.ch::after {
		content: '';
		position: absolute;
		top: 0.35em;
		bottom: 0.35em;
		left: 100%;
		width: 3px;
		background: var(--ctp-blue);
		opacity: 0;
	}

	@media (prefers-reduced-motion: no-preference) {
		.code {
			animation: slide 5.5s cubic-bezier(0.2, 0.7, 0.2, 1) both;
		}

		.ch {
			opacity: 0;
			animation: type 1ms linear calc(1.4s + var(--i) * 55ms) forwards;
		}

		.ch::after {
			animation: caret 55ms linear calc(1.4s + var(--i) * 55ms);
		}
	}
</style>
