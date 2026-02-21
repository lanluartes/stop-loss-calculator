<script lang="ts">
	import * as ButtonGroup from '$lib/components/ui/button-group';
	import { Button } from '$lib/components/ui/button/index.js';
	import { Label } from '$lib/components/ui/label'
	import Copy from '@lucide/svelte/icons/copy'
	import * as InputGroup from '$lib/components/ui/input-group';
</script>

<div class="-mb-4 flex w-full max-w-sm flex-col gap-6">
	<ButtonGroup.Root>
		<Button size="default" variant="default">Buying</Button>
		<Button size="default" variant="outline">Selling</Button>
	</ButtonGroup.Root>

	<div>
		<Label for="take-profit" class="p-1 text-foreground">
			Take Profit
		</Label>
		<InputGroup.Root>

		</InputGroup.Root>
		<Copy id="take-profit"></Copy>
	</div>
	<div>
		<Label for="stop-loss" class="p-1 text-foreground">
			Stop Loss
		</Label>
		<Copy id="stop-loss "></Copy>
	</div>
</div>
