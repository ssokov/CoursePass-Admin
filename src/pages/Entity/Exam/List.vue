<template>
  <vt-entity-view>
    <v-layout
      align-start
      justify-center
    >
      <v-flex column>
        <v-layout justify-center>
          <v-flex
            xs12
            md8
          >
            <v-layout
              align-center
              mb-2
              wrap
            >
              <v-flex>
                <v-layout align-center>
                  <h2 class="ellipsed mr-1">
                    {{ $t("exam.list.title") }}
                  </h2>
                  <span
                    v-if="store.pagination.totalItems"
                    class="text--secondary subtitle-2"
                  >
                    {{ store.pagination.totalItems }}
                  </span>
                </v-layout>
              </v-flex>
              <v-spacer />
              <v-flex shrink>
                <v-btn
                  dark
                  color="success"
                  :to="{ name: 'examAdd' }"
                >
                  <v-icon left>
                    add
                  </v-icon>
                  {{ $t("common.list.addNewLabel") }}
                </v-btn>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>

        <!-- Complex Table -->
        <v-layout justify-center>
          <v-flex shrink>
            <v-card>
              <!-- Quick filter, chips -->
              <v-card-title class="pt-0">
                <v-layout
                  justify-space-between
                  align-end
                  wrap
                  class="flex-sm-nowrap"
                >
                  <v-flex
                    xs12
                    sm4
                    md3
                    mr-sm-2
                  >
                    <v-text-field
                      v-model="store.filters.id"
                      :placeholder="
                        $t('exam.list.filter.quickFilterPlaceholder')
                      "
                      hide-details
                      @keyup.enter.native="submitFilters()"
                    />
                  </v-flex>
                  <v-flex
                    xs12
                    ml-sm-10
                    mr-sm-10
                  >
                    <multi-filters
                      :filters="store.filters"
                      :active-filters="store.activeFilters"
                      @submitFilters="submitFilters"
                    />
                  </v-flex>
                  <v-flex
                    v-if="$vuetify.breakpoint.smAndUp"
                    mt-sm-4
                  >
                    <vt-compact-pagination
                      :value="store.pagination.page"
                      :total-pages="store.pagination.totalPages"
                      @input="setCompactPagination"
                    />
                  </v-flex>
                </v-layout>
              </v-card-title>

              <!-- Table -->
              <v-data-table
                v-model="selected"
                :headers="headers"
                :items="store.list"
                :options="store.vuetifyTableOptions"
                :server-items-length="store.pagination.totalItems"
                item-key="id"
                :footer-props="{
                  itemsPerPageOptions: [10, 25, 50, 100, 500]
                }"
                :class="[
                  'data-table-wrapper-sticky-fix',
                  {
                    'min-width-table': $vuetify.breakpoint.mdAndUp,
                    'min-width-table-full': $vuetify.breakpoint.smAndDown,
                    smAndDown: $vuetify.breakpoint.smAndDown
                  }
                ]"
                :show-select="false"
                :loading="store.isLoading"
                fixed-header
                @update:options="setPagination"
              >
                <template #item.course="{ item }">
                  {{ item.course | getField("title") }}
                </template>
                <template #item.student="{ item }">
                  {{ item.student | getField("login") }}
                </template>
                <template #item.totalQuestions="{ item }">
                  {{ item.totalQuestions }}
                </template>
                <template #item.correctAnswers="{ item }">
                  {{ item.correctAnswers }}
                </template>
                <template #item.status="{ item }">
                  {{ item.status }}
                </template>
                <template #item.finalScore="{ item }">
                  {{ item.finalScore }}
                </template>
                <template #item.finishedAt="{ item }">
                  {{ item.finishedAt | tableDate }}
                </template>
                <template #item.id="{ item }">
                  <span class="text-no-wrap">
                    <v-hover v-slot="{ hover }">
                      <v-btn
                        text
                        dark
                        icon
                        :color="hover ? 'red' : 'grey'"
                        @click="deleteItem(item, 'id')"
                      >
                        <v-icon small>delete</v-icon>
                      </v-btn>
                    </v-hover>
                  </span>
                </template>
              </v-data-table>
            </v-card>
          </v-flex>
        </v-layout>
      </v-flex>
    </v-layout>
  </vt-entity-view>
</template>

<script lang="ts">
import { Component } from 'vue-property-decorator';
import { Observer } from 'mobx-vue';
import EntityList from '@/common/Entity/EntityList';
import Store from '@/common/Entity/EntityCollectionStore';
import {
  ExamSummary as Model,
  ExamSearch as SearchModel
} from '@/services/api/factory';
import MultiFilters from './components/MultiListFilters.vue';

@Observer
@Component({
  name: 'List',
  components: { MultiFilters }
})
export default class List extends EntityList {
  store: Store = new Store(Model, SearchModel);

  get headers () {
    return [
      {
        text: this.$t('exam.list.headers.course'),
        value: 'course',
        align: 'left',
        sortable: false
      },
      {
        text: this.$t('exam.list.headers.student'),
        value: 'student',
        sortable: false
      },
      {
        text: this.$t('exam.list.headers.totalQuestions'),
        value: 'totalQuestions'
      },
      {
        text: this.$t('exam.list.headers.correctAnswers'),
        value: 'correctAnswers'
      },
      {
        text: this.$t('exam.list.headers.status'),
        value: 'status'
      },
      {
        text: this.$t('exam.list.headers.finalScore'),
        value: 'finalScore'
      },
      {
        text: this.$t('exam.list.headers.finishedAt'),
        value: 'finishedAt'
      },
      {
        text: this.$t('exam.list.headers.actions'),
        value: 'id',
        sortable: false
      }
    ];
  }
}
</script>

<style lang="scss"></style>
