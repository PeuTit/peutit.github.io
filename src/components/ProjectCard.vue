<script setup>
defineProps({
  name: { type: String, required: true },
  tag: { type: String, required: true },
  description: { type: String, required: true },
  linkLabel: { type: String, required: true },
  linkHref: { type: String, required: true },
})
</script>

<template>
  <div class="card border">
    <div class="card__header">
      <span class="card__paren">(</span>
      <span class="card__defproject">defproject</span>
      <span class="card__name"> "{{ name }}"</span>
      <span class="card__tag-group">
        <span class="card__keyword"> :tag</span>
        <span class="card__tag"> "{{ tag }}"</span>
      </span>
    </div>
    <p class="card__desc">
      <span class="card__desc-quote">"</span>{{ description }}<span class="card__desc-quote">"</span>
    </p>
    <div class="card__link-line">
      <span class="card__keyword">:link</span>
      <span class="card__paren"> (</span>
      <a :href="linkHref" class="card__link" target="_blank" rel="noopener noreferrer">
        "{{ linkLabel }}"
      </a>
      <span class="card__paren">)</span>
      <span class="card__paren">)</span>
    </div>
  </div>
</template>

<style scoped>
.card {
  background: var(--color-bg-card);
  border-radius: 2px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.card__header {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0;
}

.card__paren {
  color: var(--color-muted);
  font-size: 17px;
}

.card__defproject {
  color: var(--color-accent);
  font-size: 17px;
}

.card__name {
  color: var(--color-string);
  font-size: 17px;
}

.card__tag-group {
  margin-left: auto;
}

.card__keyword {
  color: var(--color-accent);
  font-size: 13px;
}

.card__tag {
  font-size: 13px;
  color: var(--color-string);
}

.card__desc {
  font-size: 17px;
  color: var(--color-muted);
  line-height: 1.65;
}

.card__desc-quote {
  color: var(--color-string);
}

.card__link-line {
  display: flex;
  align-items: baseline;
  gap: 4px;
  font-size: 17px;
}

.card__link {
  color: var(--color-accent);
}

.card__link:hover {
  text-decoration: underline;
}
</style>
