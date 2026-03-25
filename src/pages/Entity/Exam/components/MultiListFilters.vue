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
      title: this.$t('exam.list.filter.courseId'),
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
      id: 'studentId',
      type: 'select',
      title: this.$t('exam.list.filter.studentId'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        entity: 'student',
        searchBy: 'login',
        async: true,
        component: 'vt-entity-autocomplete'
      }
    },
    {
      id: 'totalQuestions',
      type: 'input',
      title: this.$t('exam.list.filter.totalQuestions'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        type: 'number',
        component: 'v-text-field'
      }
    },
    {
      id: 'correctAnswers',
      type: 'input',
      title: this.$t('exam.list.filter.correctAnswers'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        type: 'number',
        component: 'v-text-field'
      }
    },
    {
      id: 'status',
      type: 'input',
      title: this.$t('exam.list.filter.status'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        component: 'v-text-field'
      }
    },
    {
      id: 'finalScore',
      type: 'input',
      title: this.$t('exam.list.filter.finalScore'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        type: 'number',
        component: 'v-text-field'
      }
    },
    {
      id: 'finishedAt',
      type: 'datetime',
      title: this.$t('exam.list.filter.finishedAt'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        iso: true,
        component: 'vt-datetime-picker'
      }
    },
    {
      id: 'createdAt',
      type: 'datetime',
      title: this.$t('exam.list.filter.createdAt'),
      value: null,
      values: null,
      settings: {
        placeholder: '',
        iso: true,
        component: 'vt-datetime-picker'
      }
    },
    {
      id: 'ids',
      type: 'select',
      title: this.$t('exam.list.filter.ids'),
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
      type: 'divider'
    },
    {
      id: 'statusIn',
      type: 'select',
      title: this.$t('exam.list.filter.statusIn'),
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
