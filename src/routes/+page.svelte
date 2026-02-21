<script lang="ts">
	import { Left, Right } from '$lib/components/panels';
	import * as Card from '$lib/components/ui/card';
</script>

<div class="flex h-screen items-center justify-center">
	<div class="grid grid-cols-2 gap-x-4">
		<Card.Root>
			<Card.Content>
				<Left />
			</Card.Content>
		</Card.Root>
		<Right />
	</div>
</div>
