class Company < ApplicationRecord
    has_many :contacts, inverse_of: :company, dependent: :destroy
    accepts_nested_attributes_for :contacts, allow_destroy: true
end
