<template>
  <vt-entity-view>
    <v-layout
      align-start
      justify-center
    >
      <v-flex
        xs12
        md8
        mb-2
      >
        <v-layout
          mb-2
          wrap
        >
          <v-flex>
            <h2 class="ellipsed">
              {{ store.model.id || "..." }}
            </h2>
          </v-flex>
          <v-spacer />
          <v-flex shrink>
            <v-btn
              text
              color="primary"
              :disabled="store.isLoading"
              @click.stop="navigateBack"
            >
              <v-icon
                :left="!$vuetify.breakpoint.xsOnly"
              >
                arrow_back
              </v-icon>
              <template v-if="!$vuetify.breakpoint.xsOnly">
                {{ $t("common.form.cancelButtonLabel") }}
              </template>
            </v-btn>
            <v-hover
              v-if="$route.params.id"
              v-slot="{ hover }"
            >
              <v-btn
                :color="hover ? 'error' : ''"
                icon
                @click.stop="onDelete('id')"
              >
                <v-icon>delete</v-icon>
              </v-btn>
            </v-hover>
          </v-flex>
        </v-layout>
        <v-tabs
          v-model="tab"
          mobile-break-point="0"
        >
          <v-tab
            :class="{
              'error--text': tabsHasError.includes(0)
            }"
          >
            Основные
          </v-tab>
        </v-tabs>
        <v-card v-if="store.model">
          <v-form
            ref="form"
            @submit.prevent="onSaveAndBack"
          >
            <v-card-text>
              <v-tabs-items v-model="tab">
                <v-tab-item eager>
                  <!--  generated part -->
                  <vt-form-field
                    v-model="store.model.courseId"
                    entity="course"
                    search-by="title"
                    prefetch
                    component="vt-entity-autocomplete"
                    :label="$t('exam.form.courseIdLabel')"
                    :error-messages="$t(i18nFieldError(store.errors.courseId))"
                    :disabled="store.isLoading"
                    placeholder=""
                    required
                  /><vt-form-field
                    v-model="store.model.studentId"
                    entity="student"
                    search-by="login"
                    prefetch
                    component="vt-entity-autocomplete"
                    :label="$t('exam.form.studentIdLabel')"
                    :error-messages="$t(i18nFieldError(store.errors.studentId))"
                    :disabled="store.isLoading"
                    placeholder=""
                    required
                  /><vt-form-field
                    v-model="store.model.totalQuestions"
                    component="v-text-field"
                    :label="$t('exam.form.totalQuestionsLabel')"
                    :error-messages="$t(i18nFieldError(store.errors.totalQuestions))"
                    :disabled="store.isLoading"
                    placeholder=""
                    clearable
                  /><vt-form-field
                    v-model="store.model.correctAnswers"
                    component="v-text-field"
                    :label="$t('exam.form.correctAnswersLabel')"
                    :error-messages="$t(i18nFieldError(store.errors.correctAnswers))"
                    :disabled="store.isLoading"
                    placeholder=""
                    clearable
                  /><vt-form-field
                    v-model="store.model.status"
                    component="v-text-field"
                    :label="$t('exam.form.statusLabel')"
                    :error-messages="$t(i18nFieldError(store.errors.status))"
                    :disabled="store.isLoading"
                    placeholder=""
                    required
                  /><vt-form-field
                    v-model="store.model.finalScore"
                    component="v-text-field"
                    :label="$t('exam.form.finalScoreLabel')"
                    :error-messages="$t(i18nFieldError(store.errors.finalScore))"
                    :disabled="store.isLoading"
                    placeholder=""
                    clearable
                  /><vt-form-field
                    v-model="store.model.finishedAt"
                    component="vt-datetime-picker"
                    :label="$t('exam.form.finishedAtLabel')"
                    :error-messages="$t(i18nFieldError(store.errors.finishedAt))"
                    :disabled="store.isLoading"
                    placeholder=""
                    clearable
                    iso
                  /><vt-form-field
                    v-model="store.model.questionIds"
                    entity="question"
                    search-by="id"
                    prefetch
                    component="vt-entity-autocomplete"
                    :label="$t('exam.form.questionIdsLabel')"
                    :error-messages="$t(i18nFieldError(store.errors.questionIds))"
                    :disabled="store.isLoading"
                    placeholder=""
                    required
                    multiple
                    chips
                  /><!--  end generated part -->
                </v-tab-item>
              </v-tabs-items>
            </v-card-text>
            <v-card-actions>
              <v-layout wrap>
                <v-flex
                  v-if="$vuetify.breakpoint.smAndUp"
                  xs3
                />
                <v-flex>
                  <v-layout wrap>
                    <v-btn
                      type="submit"
                      color="success"
                      :disabled="!store.isChanged || store.isLoading"
                      :loading="store.isLoading"
                      :block="$vuetify.breakpoint.xsOnly"
                      :class="!$vuetify.breakpoint.xsOnly && 'mx-2'"
                    >
                      <v-icon left>
                        done
                      </v-icon>
                      {{ $t("common.form.saveAndCloseButtonLabel") }}
                    </v-btn>

                    <v-btn
                      v-if="$route.params.id"
                      :disabled="!store.isChanged || store.isLoading"
                      :loading="store.isLoading"
                      :block="$vuetify.breakpoint.xsOnly"
                      :class="[
                        $vuetify.breakpoint.xsOnly && 'ml-0 mt-2',
                        $vuetify.breakpoint.smAndUp && 'ml-2'
                      ]"
                      outlined
                      color="accent"
                      @click.stop="onSave"
                    >
                      {{ $t("common.form.saveButtonLabel") }}
                    </v-btn>
                    <v-spacer />
                  </v-layout>
                </v-flex>
              </v-layout>
            </v-card-actions>
          </v-form>
        </v-card>
      </v-flex>
    </v-layout>
  </vt-entity-view>
</template>

<script lang="ts">
import { Component } from 'vue-property-decorator';
import { Observer } from 'mobx-vue';
import { Exam as Model } from '@/services/api/factory';
import Store from '@/common/Entity/EntityModelStore';
import EntityForm from '@/common/Entity/EntityForm';

@Observer
@Component
export default class Form extends EntityForm {
  store: Store<Model> = new Store<Model>(Model);
}
</script>

<style scoped></style>
