<script lang="ts">
	import * as InputGroup from '$lib/components/ui/input-group';
	import { Label } from '$lib/components/ui/label';
	import * as ButtonGroup from '$lib/components/ui/button-group';

	import CheckIcon from '@lucide/svelte/icons/check';
	import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down';
	import { tick } from 'svelte';
	import * as Command from '$lib/components/ui/command/index.js';
	import * as Popover from '$lib/components/ui/popover/index.js';
	import { Button } from '$lib/components/ui/button/index.js';
	import { cn } from '$lib/utils.js';

	// TODO: transform this into symbols
	const frameworks = [
		{
			value: 'sveltekit',
			label: 'SvelteKit'
		},
		{
			value: 'next.js',
			label: 'Next.js'
		},
		{
			value: 'nuxt.js',
			label: 'Nuxt.js'
		},
		{
			value: 'remix',
			label: 'Remix'
		},
		{
			value: 'astro',
			label: 'Astro'
		}
	];

	let open = $state(false);
	let value = $state('');
	let triggerRef = $state<HTMLButtonElement>(null!);

	const selectedValue = $derived(frameworks.find((f) => f.value === value)?.label);

	// We want to refocus the trigger button when the user selects
	// an item from the list so users can continue navigating the
	// rest of the form with the keyboard.
	function closeAndFocusTrigger() {
		open = false;
		tick().then(() => {
			triggerRef.focus();
		});
	}
</script>

<div class="grid w-full max-w-sm gap-6 p-5">
	<div>
		<Label for="account-size" class="p-1 text-foreground">Account Size</Label>
		<InputGroup.Root>
			<InputGroup.Addon>
				<InputGroup.Text>$</InputGroup.Text>
			</InputGroup.Addon>
			<InputGroup.Input id="account-size" placeholder="0.00" />
			<InputGroup.Addon align="inline-end">
				<InputGroup.Text>USD</InputGroup.Text>
			</InputGroup.Addon>
		</InputGroup.Root>
	</div>

	<div class="inline-flex gap-1">
		<InputGroup.Root>
			<InputGroup.Addon></InputGroup.Addon>
			<InputGroup.Input placeholder="Risk" />
		</InputGroup.Root>
		<ButtonGroup.Root>
			<Button size="default" variant="default">%</Button>
			<Button size="default" variant="outline">$</Button>
		</ButtonGroup.Root>
	</div>

	<Popover.Root bind:open>
		<Popover.Trigger bind:ref={triggerRef}>
			{#snippet child({ props })}
				<Button
					{...props}
					variant="outline"
					class="w-full justify-between text-sm text-gray-500"
					role="combobox"
					aria-expanded={open}
				>
					{selectedValue || 'Select a symbol.'}
					<ChevronsUpDownIcon class="opacity-50" />
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content class="w-inherit p-0">
			<Command.Root>
				<Command.Input placeholder="Search symbol." />
				<Command.List>
					<Command.Empty>No symbol found.</Command.Empty>
					<Command.Group value="frameworks">
						{#each frameworks as framework (framework.value)}
							<Command.Item
								value={framework.value}
								onSelect={() => {
									value = framework.value;
									closeAndFocusTrigger();
								}}
							>
								<CheckIcon class={cn(value !== framework.value && 'text-transparent')} />
								{framework.label}
							</Command.Item>
						{/each}
					</Command.Group>
				</Command.List>
			</Command.Root>
		</Popover.Content>
	</Popover.Root>

	<InputGroup.Root>
		<InputGroup.Input
			id="entry-price"
			placeholder="Entry price"
			type="number"
			class="[-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
		/>
	</InputGroup.Root>

	<div class="inline-flex gap-1">
		<InputGroup.Root>
			<InputGroup.Addon></InputGroup.Addon>
			<InputGroup.Input
				placeholder="ATR"
				type="number"
				class="[-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
			/>
		</InputGroup.Root>
		<ButtonGroup.Root>
			<Button size="default" variant="outline" class="text-xs">Price</Button>
			<Button size="default" variant="outline" class="text-xs">PIP</Button>
			<Button size="default" variant="default" class="text-xs">Ticks</Button>
		</ButtonGroup.Root>
	</div>
</div>
