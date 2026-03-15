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
	import { symbols, calculateLotSize, convertATR } from '$lib/utils/calculator.svelte';

	let open = $state(false);
	let selectedSymbol = $state('');
	let triggerRef = $state<HTMLButtonElement>(null!);

	let risk = $state<number>();

	const selectedValue = $derived(symbols.find((f) => f.value === selectedSymbol)?.label);

	// We want to refocus the trigger button when the user selects
	// an item from the list so users can continue navigating the
	// rest of the form with the keyboard.
	function closeAndFocusTrigger() {
		open = false;
		tick().then(() => {
			triggerRef.focus();
		});
	}

	let { entryPrice = $bindable(), multiplier = $bindable(), atr = $bindable() } = $props();

	// TODO: 
	// this could probably be improved, works for now
	const lotSizeBasedOnRisk = $derived.by(() => {
		if (!risk || !entryPrice || !selectedSymbol) {
			return
		}

		const slInPips = convertATR({
			symbol: selectedSymbol,
			atr,
			from: 'price', 
			to: 'pips'
		}) * multiplier

		return calculateLotSize({
			symbol: selectedSymbol,
			price: entryPrice,
			stopLossPips: slInPips,
			riskAmount: risk
		});
	});
</script>

<div class="grid w-full max-w-sm gap-6 p-5">
	<div>
		<Label for="risk" class="p-1 text-muted-foreground">Risk</Label>
		<InputGroup.Root>
			<InputGroup.Addon>
				<InputGroup.Text>$</InputGroup.Text>
			</InputGroup.Addon>
			<InputGroup.Input id="risk" placeholder="0.00" bind:value={risk} />
			<InputGroup.Addon align="inline-end">
				<InputGroup.Text>USD</InputGroup.Text>
			</InputGroup.Addon>
		</InputGroup.Root>
	</div>

	<div>
		<Label for="risk" class="p-1 text-muted-foreground">Lot size</Label>
		<InputGroup.Root>
			<InputGroup.Input id="size" placeholder="0.01" value={lotSizeBasedOnRisk}/>
		</InputGroup.Root>
	</div>

	<!--

	improvement: risk computation options
		[x] risk by usd 
		[ ] risk by percentage (needs account size)

	risk and lot size could go in a separate card
		- these are only needed for potential p&l
	-->

	<!-- <div class="inline-flex gap-1"> -->
	<!-- 	<InputGroup.Root> -->
	<!-- 		<InputGroup.Addon></InputGroup.Addon> -->
	<!-- 		<InputGroup.Input placeholder="Risk" /> -->
	<!-- 	</InputGroup.Root> -->
	<!-- 	<ButtonGroup.Root> -->
	<!-- 		<Button size="default" variant="default">%</Button> -->
	<!-- 		<Button size="default" variant="outline">$</Button> -->
	<!-- 	</ButtonGroup.Root> -->
	<!-- </div> -->

	<div>
		<Label class="p-1 text-muted-foreground">Symbol</Label>
		<Popover.Root bind:open>
			<Popover.Trigger bind:ref={triggerRef}>
				{#snippet child({ props })}
					<Button
						{...props}
						variant="outline"
						class="w-full justify-between text-sm {selectedSymbol ? '' : 'text-gray-500'}"
						role="combobox"
						aria-expanded={open}
					>
						{selectedValue || 'Select symbol.'}
						<ChevronsUpDownIcon class="opacity-50" />
					</Button>
				{/snippet}
			</Popover.Trigger>
			<Popover.Content class="w-inherit p-0">
				<Command.Root>
					<Command.Input placeholder="Search symbol." />
					<Command.List>
						<Command.Empty>No symbol found.</Command.Empty>
						<Command.Group value="symbols">
							{#each symbols as symbol (symbol.value)}
								<Command.Item
									value={symbol.value}
									onSelect={() => {
										selectedSymbol = symbol.value;
										closeAndFocusTrigger();
									}}
								>
									<CheckIcon class={cn(selectedSymbol !== symbol.value && 'text-transparent')} />
									{symbol.label}
								</Command.Item>
							{/each}
						</Command.Group>
					</Command.List>
				</Command.Root>
			</Popover.Content>
		</Popover.Root>
	</div>

	<div>
		<Label class="p-1 text-muted-foreground">Entry Price</Label>
		<InputGroup.Root>
			<InputGroup.Input
				id="entry-price"
				placeholder="Entry price"
				type="number"
				bind:value={entryPrice}
				class="[-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
			/>
		</InputGroup.Root>
	</div>

	<div>
		<Label class="p-1 text-muted-foreground">ATR</Label>
		<div class="inline-flex gap-1">
			<InputGroup.Root>
				<InputGroup.Addon></InputGroup.Addon>
				<InputGroup.Input
					placeholder="ATR"
					type="number"
					class="[-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
					bind:value={atr}
				/>
			</InputGroup.Root>
			<ButtonGroup.Root>
				<Button size="default" variant="outline" class="text-xs">Price</Button>
				<Button size="default" variant="outline" class="text-xs">PIP</Button>
				<Button size="default" variant="default" class="text-xs">Ticks</Button>
			</ButtonGroup.Root>
		</div>
	</div>

	<div>
		<Label for="account-size" class="p-1 text-muted-foreground">SL Multiplier</Label>
		<InputGroup.Root>
			<InputGroup.Addon></InputGroup.Addon>
			<InputGroup.Input
				placeholder="1.5"
				type="number"
				class="[-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
				bind:value={multiplier}
			/>
		</InputGroup.Root>
	</div>
</div>
