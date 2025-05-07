class Note < ApplicationRecord
  belongs_to :contact
  has_rich_text :content
end
