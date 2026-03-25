<template>
  <vt-multi-filter
    :items="filterItems"
    :filters="filters"
    autofocus
    :label="$t('common.list.filter.title')"
    @submitFilters="$emit('submitFilters')"
  />
</template>

<script lang="ts">
import { Component } from 'vue-property-decorator';
import { Observer } from 'mobx-vue';
import EntityListFilters from '@/common/Entity/EntityListFilters';

@Observer
@Component
export default class MultiListFilters extends EntityListFilters {
  filterItems = [
    {
      id: 'title',
      type: 'input',
      title: this.$t('course.list.filter.title'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        component: 'v-text-field'
      }
    },
    {
      id: 'description',
      type: 'input',
      title: this.$t('course.list.filter.description'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        component: 'v-text-field'
      }
    },
    {
      id: 'availabilityType',
      type: 'input',
      title: this.$t('course.list.filter.availabilityType'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        component: 'v-text-field'
      }
    },
    {
      id: 'availableFrom',
      type: 'datetime',
      title: this.$t('course.list.filter.availableFrom'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        iso: true,
        component: 'vt-datetime-picker'
      }
    },
    {
      id: 'availableTo',
      type: 'datetime',
      title: this.$t('course.list.filter.availableTo'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        iso: true,
        component: 'vt-datetime-picker'
      }
    },
    {
      id: 'timeLimitMinutes',
      type: 'input',
      title: this.$t('course.list.filter.timeLimitMinutes'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        type: 'number',
        component: 'v-text-field'
      }
    },
    {
      id: 'createdAt',
      type: 'datetime',
      title: this.$t('course.list.filter.createdAt'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        iso: true,
        component: 'vt-datetime-picker'
      }
    },
    {
      id: 'statusId',
      type: 'select',
      title: this.$t('course.list.filter.statusId'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        itemText: 'text',
        itemValue: 'value',
        component: 'vt-status-select'
      }
    },
    {
      id: 'ids',
      type: 'select',
      title: this.$t('course.list.filter.ids'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        itemText: 'text',
        itemValue: 'value',
        component: 'v-text-field'
      }
    },
    {
      id: 'availableToFrom',
      type: 'datetime',
      title: this.$t('course.list.filter.availableToFrom'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        iso: true,
        component: 'vt-datetime-picker'
      }
    },
    {
      type: 'divider'
    },
    {
      id: 'availableFromTo',
      type: 'datetime',
      title: this.$t('course.list.filter.availableFromTo'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        iso: true,
        component: 'vt-datetime-picker'
      }
    }
  ].filter(Boolean)
}
</script>
