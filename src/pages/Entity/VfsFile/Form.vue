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
              {{ store.model.title || "..." }}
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
                @click.stop="onDelete('title')"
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
                    v-model="store.model.folderId"
                    entity="vfsfolder"
                    search-by="title"
                    prefetch
                    component="vt-entity-autocomplete"
                    :label="$t('vfsFile.form.folderIdLabel')"
                    :error-messages="$t(i18nFieldError(store.errors.folderId))"
                    :disabled="store.isLoading"
                    placeholder=""
                    required
                  /><vt-form-field
                    v-model="store.model.title"
                    component="v-text-field"
                    :label="$t('vfsFile.form.titleLabel')"
                    :error-messages="$t(i18nFieldError(store.errors.title))"
                    :disabled="store.isLoading"
                    placeholder=""
                    required
                  /><vt-form-field
                    v-model="store.model.path"
                    component="v-text-field"
                    :label="$t('vfsFile.form.pathLabel')"
                    :error-messages="$t(i18nFieldError(store.errors.path))"
                    :disabled="store.isLoading"
                    placeholder=""
                    required
                  /><vt-form-field
                    v-model="store.model.params"
                    component="v-textarea"
                    :label="$t('vfsFile.form.paramsLabel')"
                    :error-messages="$t(i18nFieldError(store.errors.params))"
                    :disabled="store.isLoading"
                    placeholder=""
                    clearable
                  /><vt-form-field v-model="store.model.isFavorite">
					<template #component-slot>
	                  <v-checkbox
	                    v-model="store.model.isFavorite"
						:error-messages="$t(i18nFieldError(store.errors.isFavorite))"
                    	:disabled="store.isLoading"
						:label="$t('vfsFile.form.isFavoriteLabel')"
						color="primary"
	                  />
					</template>
                  </vt-form-field>
                  <vt-form-field
                    v-model="store.model.mimeType"
                    component="v-text-field"
                    :label="$t('vfsFile.form.mimeTypeLabel')"
                    :error-messages="$t(i18nFieldError(store.errors.mimeType))"
                    :disabled="store.isLoading"
                    placeholder=""
                    required
                  /><vt-form-field
                    v-model="store.model.fileSize"
                    component="v-text-field"
                    :label="$t('vfsFile.form.fileSizeLabel')"
                    :error-messages="$t(i18nFieldError(store.errors.fileSize))"
                    :disabled="store.isLoading"
                    placeholder=""
                    clearable
                  /><vt-form-field v-model="store.model.fileExists">
					<template #component-slot>
	                  <v-checkbox
	                    v-model="store.model.fileExists"
						:error-messages="$t(i18nFieldError(store.errors.fileExists))"
                    	:disabled="store.isLoading"
						:label="$t('vfsFile.form.fileExistsLabel')"
						color="primary"
	                  />
					</template>
                  </vt-form-field>
                  <vt-form-field
                    v-model="store.model.statusId"
                    component="vt-status-select"
                    :label="$t('vfsFile.form.statusIdLabel')"
                    :error-messages="$t(i18nFieldError(store.errors.statusId))"
                    :disabled="store.isLoading"
                    placeholder=""
                    required
                    compact
                    :row="$vuetify.breakpoint.smAndUp"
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
import { VfsFile as Model } from '@/services/api/factory';
import Store from '@/common/Entity/EntityModelStore';
import EntityForm from '@/common/Entity/EntityForm';

@Observer
@Component
export default class Form extends EntityForm {
  store: Store<Model> = new Store<Model>(Model);
}
</script>

<style scoped></style>
