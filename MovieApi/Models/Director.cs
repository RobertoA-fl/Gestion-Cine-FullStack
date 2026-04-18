using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
namespace MovieApi.Models;

[Table("director")]
public class Director
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    [Column("id")]
    public int Id {get; set; }
    [Column("name")]
    public string Name {get; set; } = string.Empty;
    [Column("nationality")]
    public string Nationality {get; set; } = string.Empty;
    [Column("age")]
    public int Age {get; set; }
    [Column("active")]
    public bool Active {get; set; }
}