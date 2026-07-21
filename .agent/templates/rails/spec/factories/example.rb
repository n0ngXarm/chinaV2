# spec/factories/example.rb — FactoryBot factory pattern
# Replace 'example' with your model name.
FactoryBot.define do
  factory :user do
    email    { Faker::Internet.unique.email }
    password { "Password1!" }
    # Add other required fields here
  end

  # factory :project do
  #   association :user
  #   title       { Faker::Lorem.sentence(word_count: 3) }
  #   description { Faker::Lorem.paragraph }
  # end
end
