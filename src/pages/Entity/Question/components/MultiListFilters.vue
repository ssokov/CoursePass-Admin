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
      id: 'courseId',
      type: 'select',
      title: this.$t('question.list.filter.courseId'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        entity: 'course',
        searchBy: 'title',
        async: true,
        component: 'vt-entity-autocomplete'
      }
    },
    {
      id: 'photoFileId',
      type: 'input',
      title: this.$t('question.list.filter.photoFileId'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        type: 'number',
        component: 'vt-vfs-file-input'
      }
    },
    {
      id: 'questionText',
      type: 'input',
      title: this.$t('question.list.filter.questionText'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        component: 'v-text-field'
      }
    },
    {
      id: 'questionType',
      type: 'input',
      title: this.$t('question.list.filter.questionType'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        component: 'v-text-field'
      }
    },
    {
      id: 'createdAt',
      type: 'datetime',
      title: this.$t('question.list.filter.createdAt'),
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
      id: 'ids',
      type: 'select',
      title: this.$t('question.list.filter.ids'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        itemText: 'text',
        itemValue: 'value',
        component: 'v-text-field'
      }
    }
  ].filter(Boolean)
}
</script>
