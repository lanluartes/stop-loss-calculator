<script lang="ts">
	import * as ButtonGroup from '$lib/components/ui/button-group';
	import { Button } from '$lib/components/ui/button/index.js';
	import { Label } from '$lib/components/ui/label';
	import Copy from '@lucide/svelte/icons/copy';

	const { entryPrice, multiplier, atr } = $props();

	const tp = $derived.by(() => {
		if (!entryPrice || !atr) {
			return 0;
		}

		const tp = entryPrice + atr;
		return tp.toPrecision(6);
	});

	const sl = $derived.by(() => {
		if (!entryPrice || !atr || !multiplier) {
			return 0;
		}
		

		const sl = (entryPrice - atr * multiplier);

		return sl.toPrecision(6);
	});
</script>

<!-- TODO -->
<!-- add a trigger an option (button) to choose between showing TP and SL in pips or as price -->
<!-- show profit and loss in usd (might need lot size) -->

<div class="-mb-4 flex w-full max-w-sm flex-col gap-6">
	<ButtonGroup.Root>
		<Button size="default" variant="default">Long</Button>
		<Button size="default" variant="outline">Short</Button>
	</ButtonGroup.Root>

	<div>
		<Label for="take-profit" class="p-1 pl-0 text-foreground">Take Profit</Label>
		<div class="flex flex-row gap-4 align-baseline">
			<h2 class="scroll-m-20 text-4xl font-extrabold tracking-tight text-green-400 lg:text-5xl">
				{tp}
			</h2>
			<Copy id="take-profit" class="self-center"></Copy>
		</div>
		<p class="text-sm text-muted-foreground">--.-- USD</p>
	</div>

	<div>
		<Label for="stop-loss" class="p-1 pl-0 text-foreground">Stop Loss</Label>
		<div class="flex flex-row gap-4 align-baseline">
			<h2 class="scroll-m-20 text-4xl font-extrabold tracking-tight text-red-400 lg:text-5xl">
				{sl ? sl : 0}
			</h2>
			<Copy id="stop-profit" class="self-center"></Copy>
		</div>
		<p class="text-sm text-muted-foreground">--.-- USD</p>
	</div>
</div>
