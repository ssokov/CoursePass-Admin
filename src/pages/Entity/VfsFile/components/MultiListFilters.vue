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
      id: 'folderId',
      type: 'select',
      title: this.$t('vfsFile.list.filter.folderId'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        entity: 'vfsfolder',
        searchBy: 'title',
        async: true,
        component: 'vt-entity-autocomplete'
      }
    },
    {
      id: 'title',
      type: 'input',
      title: this.$t('vfsFile.list.filter.title'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        component: 'v-text-field'
      }
    },
    {
      id: 'path',
      type: 'input',
      title: this.$t('vfsFile.list.filter.path'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        component: 'v-text-field'
      }
    },
    {
      id: 'params',
      type: 'input',
      title: this.$t('vfsFile.list.filter.params'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        component: 'v-text-field'
      }
    },
    {
      id: 'isFavorite',
      type: 'boolean',
      title: this.$t('vfsFile.list.filter.isFavorite'),
      value: true,
      values: null,
      settings: {
        placeholder: '',
        itemText: 'text',
        itemValue: 'value',
        component: 'v-checkbox'
      }
    },
    {
      id: 'mimeType',
      type: 'input',
      title: this.$t('vfsFile.list.filter.mimeType'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        component: 'v-text-field'
      }
    },
    {
      id: 'fileSize',
      type: 'input',
      title: this.$t('vfsFile.list.filter.fileSize'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        type: 'number',
        component: 'v-text-field'
      }
    },
    {
      id: 'fileExists',
      type: 'boolean',
      title: this.$t('vfsFile.list.filter.fileExists'),
      value: true,
      values: null,
      settings: {
        placeholder: '',
        itemText: 'text',
        itemValue: 'value',
        component: 'v-checkbox'
      }
    },
    {
      id: 'createdAt',
      type: 'datetime',
      title: this.$t('vfsFile.list.filter.createdAt'),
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
      title: this.$t('vfsFile.list.filter.statusId'),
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
      type: 'divider'
    },
    {
      id: 'ids',
      type: 'select',
      title: this.$t('vfsFile.list.filter.ids'),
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
