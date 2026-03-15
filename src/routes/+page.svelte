<script lang="ts">
	import { Left, Right } from '$lib/components/panels';
	import * as Card from '$lib/components/ui/card';

	let entryPrice = $state();
	let multiplier = $state(1.5);
	let atr = $state()
</script>

<div class="flex h-screen items-center justify-center">
	<div class="grid grid-cols-2 gap-x-4">
		<Card.Root>
			<Card.Content>
				<Left bind:entryPrice bind:multiplier bind:atr/>
			</Card.Content>
		</Card.Root>
		<Right {entryPrice} {multiplier} {atr}/>
	</div>
</div>
