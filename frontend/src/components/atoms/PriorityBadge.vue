<template>
  <q-badge :color="color" :label="label" />
</template>

<script>
const COLORS = { low: 'grey', medium: 'orange', high: 'red' };
const LABELS = { low: 'Baja', medium: 'Media', high: 'Alta' };

/**
 * Resolved example atom — reference for the atoms/molecules/organisms
 * convention. Small, presentational, no business logic.
 */
export default {
  name: 'PriorityBadge',
  props: {
    priority: {
      type: String,
      required: true,
      validator: (value) => Object.keys(COLORS).includes(value)
    }
  },
  computed: {
    color() {
      return COLORS[this.priority];
    },
    label() {
      return LABELS[this.priority];
    }
  }
};
</script>
