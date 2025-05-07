class Contact < ApplicationRecord
  belongs_to :company
  has_many :notes, dependent: :destroy
  accepts_nested_attributes_for :notes, allow_destroy: true
  has_one_attached :avatar
end
